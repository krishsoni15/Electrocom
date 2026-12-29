"""Turn local, authorised website exports into a private text archive and JSONL.
No network requests. Does not execute HTML, scripts or installer files.
Use a new output folder outside the source folders.
"""
import argparse, re, json, hashlib, csv, sys
from pathlib import Path
from urllib.parse import urlparse,unquote
try:
 from bs4 import BeautifulSoup
except ImportError:
 sys.exit('Install requirements first: python -m pip install -r requirements.txt')
hostset={'www.electrocom.in','www.easyofficesoftware.com'}
skip=re.compile(r'(^|/)(?:admin|api|login|user_login|forgot_password_view|bank_details|account|checkout|cart|profile/private|node_modules|\.git)(/|\.|$)',re.I)
def tidy(t):
 return ' '.join(t.split())
def blocktext(tag):
 for br in tag.find_all('br'):br.replace_with('\n')
 for n in tag.select('li,p,article,div,tr,section,h1,h2,h3,h4,h5,h6'):
  n.insert_before('\n');n.insert_after('\n')
 return '\n'.join(tidy(p) for p in tag.get_text(' ').splitlines() if tidy(p))
def pieces(t,limit=950):
 out=''
 for line in t.splitlines():
  line=line.strip()
  if not line:continue
  if len(out)+len(line)+1>limit and out:
   yield out;out=''
  while len(line)>limit:
   j=line.rfind(' ',limit//2,limit)
   if j<0:j=limit
   yield line[:j]
   line=line[j:].strip()
  out=(out+'\n'+line).strip()
 if out:yield out
def extract(p):
 if p.suffix.lower()=='.pdf':
  from pypdf import PdfReader
  pdf=PdfReader(p)
  t='\n'.join((q.extract_text() or '') for q in pdf.pages)
  return p.stem,'',t,[],t
 raw=p.read_bytes()
 if p.suffix.lower()=='.txt':
  t=raw.decode('utf-8-sig',errors='replace')
  return p.stem,'',t,[],t
 if b'<' not in raw[:1024]:raise ValueError('Not HTML')
 soup=BeautifulSoup(raw,'html.parser')
 title=tidy(soup.title.get_text(' ')) if soup.title else p.stem
 canon=soup.select_one('link[rel=canonical][href]')
 url=canon['href'].split('?')[0].split('#')[0] if canon else ''
 for n in soup.select('script,style,svg,template,noscript,iframe,input,textarea,object,embed'):n.decompose()
 body=soup.body or soup
 if 'request is being verified' in body.get_text(' ',strip=True)[:300].lower():raise ValueError('Verification page')
 original='\n'.join(tidy(t) for t in body.stripped_strings if tidy(t))
 for n in body.select('header,nav,footer,form,.modal,.offcanvas,.breadcrumb,#cookie-banner'):n.decompose()
 qas=[]
 for n in body.select('.accordion-item'):
  if n.select_one('.accordion-item'):continue
  q=n.select_one('.accordion-header,.accordion-button'); a=n.select_one('.accordion-body')
  if not q or not a:continue
  ans=tidy(a.get_text(' ',strip=True))
  if ans:qas.append((tidy(q.get_text(' ',strip=True)),ans,q.get('id','')))
  n.decompose()
 return title,url,original,qas,blocktext(body.select_one('main') or body)
def main():
 ap=argparse.ArgumentParser(description=__doc__)
 ap.add_argument('--electrocom',type=Path)
 ap.add_argument('--easyoffice',type=Path)
 ap.add_argument('--out',type=Path,default=Path('private-export'))
 args=ap.parse_args()
 inputs=[('www.electrocom.in',args.electrocom),('www.easyofficesoftware.com',args.easyoffice)]
 roots=[r for _,r in inputs if r]
 if not roots or not all(r.is_dir() for r in roots):ap.error('Provide a folder of locally exported pages for each selected site.')
 for r in roots:
  if args.out.resolve().is_relative_to(r.resolve()):ap.error('Output must be outside the input trees.')
 args.out.mkdir(parents=True,exist_ok=False)
 hit={};seen=set();found=0;count=0
 audit=Path(__file__).with_name('Source-audit.csv')
 if audit.is_file():
  with audit.open(encoding='utf-8-sig') as f:
   for row in csv.DictReader(f):
    if row['HTTP']=='200':hit[unquote(row['URL']).rstrip('/').casefold()]=row['URL']
 with (args.out/'local-raw.txt').open('w',encoding='utf8') as txt,(args.out/'local-review.jsonl').open('w',encoding='utf8') as db,(args.out/'log.txt').open('w',encoding='utf8') as log:
  for host,root in inputs:
   if not root:continue
   for p in sorted(root.rglob('*')):
    rel=p.relative_to(root).as_posix()
    if not p.is_file() or p.is_symlink() or not p.resolve().is_relative_to(root.resolve()):continue
    if skip.search(rel) or p.suffix.lower() not in ('.html','.htm','.php','.xhtml','.txt','.pdf',''):continue
    try:
     if p.stat().st_size>30000000:raise ValueError('File exceeds 30MB')
     title,canonical,t,qa,other=extract(p)
     if not t.strip():raise ValueError('No readable text layer')
     route=re.sub('^(?:www\\.)?'+re.escape(host[4:])+'/', '',rel,flags=re.I)
     base='https://'+host+'/'
     url=''
     aliases=[canonical,base+re.sub(r'(^|/)index[.]html?$','',route),base+route,base+re.sub(r'[.]html?$','',route)]
     for guess in aliases:
      key=unquote(guess).rstrip('/').casefold()
      if key in hit and hit[key].startswith(base):url=hit[key];break
     if canonical.startswith(base) and not url:url=canonical
     if url and skip.search(urlparse(url).path):continue
     ref=url or (host+' local '+rel)
     found+=1;txt.write('\n\n--- '+ref+' ---\n'+title+'\n'+t+'\n')
     log.write('OK '+rel+' '+('URL '+url if url else 'URL needs review')+'\n')
     def add(v,typ,anchor=''):
      nonlocal count
      h=hashlib.sha256(tidy(v).casefold().encode()).hexdigest()
      if h in seen:return
      seen.add(h);count+=1
      db.write(json.dumps(dict(id='local-'+h[:20],source_url=url,local_file=rel,heading_id=anchor,title=title,topic=typ,text=v,review_required=True),ensure_ascii=False)+'\n')
     for q,a,anchor in qa:
      for chunk in pieces(a,820):add(q+'\n'+chunk,'faq',anchor)
     for part in pieces(other):add(title+'\n'+part,'page')
    except Exception as e:log.write('SKIP '+rel+' '+str(e).splitlines()[0][:150]+'\n')
 print('Pages:',found,'Chunks:',count,'Review the log and remove private, obsolete or unverified material before indexing.')
 if not found:sys.exit(1)
if __name__=='__main__':main()
