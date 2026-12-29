"""Offline lexical smoke test. No API, network, embeddings or model required."""
from pathlib import Path
import collections, math, sys, re, json, difflib, csv
K=Path(__file__).resolve().parent
rows=[json.loads(s) for s in (K/'Electrocom-RAG.jsonl').read_text(encoding='utf8').splitlines()]
stop=set('the this and in can a is for of to it does what who where when an me i are at from my how hai ka ki ko ke kya se mai mein meri mera h ha hu k liye tum mujhe karna kare karu kaise batao de do ye ho bhi aap par aur milta batana kab kaha kahan milega pe to or software need chahiye bhai please with as about your that by use us'.split())
syn={}
for group in ['cost fees fee rate amount prices pricing price kitna kitne paisa charges rs rupees','phone contact call helpline mobile tel customer-care','number no','email mail','address location pincode landmark','timing timings hours time open','howto steps process procedure','version build release versions','cashflow','stock inventory','online web','bill billing bills','compare comparison difference vs versus','upload uploading','invoice invoices','collect collection','reconcile matching matched match mismatch mismatches reconciliation','trial demo','return returns','accounting accounts','industries industrial industry','form forms','users user','validity duration','licence license','install installation installer setup','activation activate','support help','loan loans','renewal renew','generate generation','discount discounts','videos video tutorial training','companies company','report reports','vacancies vacancy openings jobs job career careers','clients customers client assessee','import imports importing','download downloads','update updates','desktop pc computer laptop','restore recovery','cloud saas','staff employees headcount','whatsapp watsapp','error errors']:
 parts=group.split()
 for p in parts:syn[p]=parts[0]
def tokens(s):
 s=s.casefold()
 s=re.sub(r'\beasy[ _-]*(office|tax|audit|acc|gst|tds|cma|invest)\b',r'easy\1',s)
 s=re.sub(r'gstr[ -]?(\d+[abc]?)',r'gstr\1 \1',s)
 s=re.sub('e[ -]invoice','einvoice',s)
 return [syn.get(t,t) for t in re.findall('[a-z0-9]+',s) if t not in stop and len(t)>1]
def fields(r):
 core=tokens(r['question']+' '+r['question_hinglish'])
 full=tokens(r['answer'].split('https:')[0])
 prod=tokens(r['product'])
 return set(core),set(full),set(prod)
index=[fields(r) for r in rows]
df=collections.Counter(w for a,b,c in index for w in a|b|c)
def retrieve(query,limit=4):
 ordered=tokens(query)
 q=set(ordered)
 for t in list(q):
  if t not in df and len(t)>=5:
   match=difflib.get_close_matches(t,df.keys() | syn.keys(),1,cutoff=.81)
   if match:q.add(syn.get(match[0],match[0]))
 hits=[]
 for i,(a,b,c) in enumerate(index):
  if rows[i]['topic']=='video' and 'videos' not in q:continue
  w=sum(math.log(1+(len(rows)+1)/(df[t]+1))*(1.3 if t in a else 1.08 if t in c else .62) for t in q&(a|b|c))
  if not w:continue
  w*=1+len(q&(a|b|c))/max(1,len(q))
  if len(ordered)>1:
   fields_to_check=[tokens(rows[i][field]) for field in ('question','question_hinglish')]
   if any((' '+' '.join(ordered)+' ') in (' '+' '.join(t)+' ') for t in fields_to_check):w*=1.28
  if rows[i]['topic']=='video':w*=1.75
  if 'cost' in q and rows[i]['topic']=='price':w*=1.55
  if 'phone' in q and rows[i]['topic']=='contact':w*=1.28
  hits.append((w,i))
 return [rows[i] for _,i in sorted(hits,reverse=True)[:limit]]
if __name__=='__main__':
 if sys.argv[1:]==['--test']:
  with (K/'Test-queries.csv').open(encoding='utf-8-sig') as f:tests=list(csv.DictReader(f))
  scores=[]
  for t in tests:
   results=[r['id'] for r in retrieve(t['query'])]
   rank=next((i+1 for i,hit in enumerate(results) if hit in t['acceptable_ids'].split()),0)
   scores.append(rank)
   if rank!=1:print(rank,t['query'],results)
  print('Top 1:',scores.count(1),'Top 4:',sum(bool(i) for i in scores),'Total:',len(scores))
 elif len(sys.argv)<2:print('python search.py "easygst price" or python search.py --test')
 else:
  hits=retrieve(' '.join(sys.argv[1:]))
  if not hits:print('No match. Ask for a product name or a specific task.')
  for r in hits:print(r['id'],r['question'],'\n',r['answer'],'\n',' '.join(r['sources']),'\n')
