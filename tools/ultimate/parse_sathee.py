"""Small SATHEE text extractor; output is always an unverified review candidate."""
from html.parser import HTMLParser
class Text(HTMLParser):
 def __init__(self):super().__init__();self.parts=[]
 def handle_data(self,d):
  t=' '.join(d.split())
  if t:self.parts.append(t)
def parse(source):
 p=Text();p.feed(source);return {'text':' '.join(p.parts),'status':'unverified','source_id':'sathee'}
