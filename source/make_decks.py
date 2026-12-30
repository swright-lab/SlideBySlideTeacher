"""Rebuilds the three PowerPoint files in downloads/. Needs: pip install python-pptx
Run from the site folder:  python source/make_decks.py"""
import copy,os
from pptx import Presentation
from pptx.util import Inches,Pt,Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN,MSO_ANCHOR
from pptx.oxml.ns import qn
TEAL,CREAM,RUST,GOLD='103C3F','FFF9EC','9B3E1C','FFCF79'
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
ALT='A fox in a green coat looks over his shoulder and tucks a letter into his coat.'
def base(title):
    p=Presentation();old=p.slide_width;p.slide_width,p.slide_height=Inches(13.333),Inches(7.5)
    k=p.slide_width/old
    keep={'Title Slide','Title and Content','Title Only','Blank'}
    for l in list(p.slide_layouts):
        if l.name not in keep:p.slide_layouts.remove(l)
    for part in [p.slide_master,*p.slide_layouts]:
        for s in part.placeholders:
            if s._element.spPr.find(qn('a:xfrm')) is not None:s.left,s.width=int(s.left*k),int(s.width*k)
            if s.placeholder_format.type==1 or 'Title' in s.name:
                for ap in s._element.iter(qn('a:bodyPr')):ap.set('anchor','ctr')
    # theme: Arial and the lesson colors, so new slides match
    from lxml import etree
    th=next(r.target_part for r in p.slide_master.part.rels.values() if r.reltype.endswith('/theme'))
    t=etree.fromstring(th.blob);ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
    for f in t.findall('.//a:fontScheme/*/a:latin',ns):f.set('typeface','Arial')
    for tag,c in dict(dk2=TEAL,lt2=CREAM,accent1=TEAL,accent2=GOLD,accent3=RUST,accent4='17A398',accent5='8B4FC9',accent6='E0447C',hlink='0E6F67').items():
        e=t.find('.//a:clrScheme/a:'+tag,ns)
        for c0 in list(e):e.remove(c0)
        etree.SubElement(e,qn('a:srgbClr')).set('val',c)
    th._blob=etree.tostring(t,xml_declaration=True,encoding='UTF-8',standalone=True)
    p.core_properties.title=title;p.core_properties.author='Slide by Slide';return p
def bg(s,c):s.background.fill.solid();s.background.fill.fore_color.rgb=RGBColor.from_string(c)
def put(sh,paras,x,y,w,h,anchor=MSO_ANCHOR.TOP):
    sh.left,sh.top,sh.width,sh.height=[Inches(v) for v in (x,y,w,h)]
    tf=sh.text_frame;tf.word_wrap=True;tf.vertical_anchor=anchor
    for i,(t,size,bold,color) in enumerate(paras):
        q=tf.paragraphs[0] if i==0 else tf.add_paragraph()
        q.alignment=PP_ALIGN.LEFT;q.space_after=Pt(14)
        pPr=q._p.get_or_add_pPr();pPr.set('marL','0');pPr.set('indent','0')
        if pPr.find(qn('a:buNone')) is None:pPr.append(pPr.makeelement(qn('a:buNone'),{}))
        r=q.add_run();r.text=t;r.font.size=Pt(size);r.font.bold=bold;r.font.color.rgb=RGBColor.from_string(color)
def slide(p,color,title,tc,body,notes,tbox=(.95,.55,11.4,1.15),bbox=(.95,1.95,11.4,3.7),layout='Title and Content',tsize=44):
    s=p.slides.add_slide(next(l for l in p.slide_layouts if l.name==layout));bg(s,color)
    put(s.shapes.title,[(title,tsize,True,tc)],*tbox,anchor=MSO_ANCHOR.MIDDLE)
    if body:
        ph=[x for x in s.placeholders if x.placeholder_format.idx==1]
        put(ph[0] if ph else s.shapes.add_textbox(0,0,1,1),body,*bbox)
    s.notes_slide.notes_text_frame.text=notes;return s
def button(s,label,x,y,w,h,fill,color,size=24):
    b=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,*[Inches(v) for v in (x,y,w,h)]);b.name='Button: '+label
    b.adjustments[0]=.12;b.fill.solid();b.fill.fore_color.rgb=RGBColor.from_string(fill);b.line.fill.background();b.shadow.inherit=False
    tf=b.text_frame;tf.word_wrap=True;tf.vertical_anchor=MSO_ANCHOR.MIDDLE;q=tf.paragraphs[0];q.alignment=PP_ALIGN.CENTER
    r=q.add_run();r.text=label;r.font.size=Pt(size);r.font.bold=True;r.font.color.rgb=RGBColor.from_string(color);return b
def link(b,s):b.click_action.target_slide=s
def fox(p,full):
    s1=slide(p,TEAL,'Why did the fox hide the letter?',CREAM,[('Reading for clues',28,False,CREAM)],'Ask: What do you notice? Give everyone five quiet seconds.\n\nTake two predictions. Do not say whether either one is right.',(.55,1.5,5.1,2.7),(.55,4.35,5.1,.8),'Title Slide',48)
    pic=s1.shapes.add_picture(os.path.join(ROOT,'assets/Fox_Illustration.jpg'),Inches(5.833),0,Inches(7.5),Inches(7.5));pic._element.nvPicPr.cNvPr.set('descr',ALT);pic.name='Fox picture'
    s2=slide(p,CREAM,'Learning goal',RUST,[('I can use two clues to explain the fox’s choice.',48,True,TEAL)],'Ask: How many clues will we need?\n\nListen for two. Have a partner say the goal in different words.')
    s3=slide(p,CREAM,'What does the fox do?',RUST,[('“The fox looked over his shoulder and tucked the letter beneath his coat.”',44,True,TEAL),('Why might he look back?',28,False,TEAL)],'Ask: Which action gives you a clue?\n\nModel one: “When I look over my shoulder, I am checking whether someone is watching.” Let partners find the second.\n\nStudents who choose Bored come back here. Ask them: What would a bored fox do with a letter?')
    if not full:return
    s4=slide(p,TEAL,'Is the fox worried or bored?',CREAM,[('Choose the feeling his actions show.',32,False,CREAM)],'Ask students to give a partner one reason before anyone clicks.\n\nBored returns to the clue on slide 3. Worried opens slide 5.',(.9,.9,11.5,1.2),(.9,2.3,11.5,1))
    s5=slide(p,CREAM,'Worried fits the clues',RUST,[('He may be afraid someone will see the letter.',30,False,TEAL),('On your own, name two clues and explain your inference.',46,True,TEAL)],'Give one quiet minute to write.\n\nLook for two actions and a reason. Sample: “He looked over his shoulder to see if anyone was watching. He tucked the letter in his coat so nobody could see it. I think he was worried.”\n\nAccept a different feeling if both clues support it.',bbox=(.95,1.75,11.4,3.6))
    b=[button(s1,'Start reading',.57,5.7,2.95,.85,GOLD,TEAL),button(s2,'Find the clues',.97,5.95,3.3,.85,TEAL,CREAM),button(s3,'Go to the question',.97,5.95,3.9,.85,TEAL,CREAM),button(s4,'Worried',.9,4.5,5,1.3,GOLD,TEAL,32),button(s4,'Bored',6.6,4.5,5,1.3,GOLD,TEAL,32),button(s5,'Read the clues again',.97,5.95,4.1,.85,TEAL,CREAM),button(s5,'Start over',5.35,5.95,2.4,.85,GOLD,TEAL)]
    for x,y in zip(b,[s2,s3,s4,s5,s3,s3,s1]):link(x,y)
def template(p):
    s1=slide(p,TEAL,'Type a question that makes students curious',CREAM,[('Add your subject and topic',28,False,CREAM)],'TIP: Replace the title with a real question, such as “Why does a metal spoon feel colder than a wooden one?”\n\nAdd one picture on the right half. Give it alt text.',(.55,1.3,6,2.9),(.55,4.35,6,.8),'Title Slide',44)
    s2=slide(p,CREAM,'Learning goal',RUST,[('I can _____ by _____.',48,True,TEAL)],'TIP: Name one skill and how students will show it. “I can explain why metal feels cold by describing how heat moves.”')
    s3=slide(p,CREAM,'Look for a clue',RUST,[('Type one clue, quotation, picture or worked step here.',40,True,TEAL),('What do you notice about _____?',28,False,TEAL)],'TIP: Students who choose the wrong answer come back to this slide. Make sure the clue helps without giving the answer away.')
    s4=slide(p,TEAL,'Type a question with two believable answers',CREAM,[('Tell a partner your reason before you choose.',32,False,CREAM)],'TIP: Base the wrong answer on a mistake your students really make.\n\nTo change a button, click the words inside it and type. Best answer opens slide 5. Other answer returns to slide 3.\n\nSwap the two buttons’ positions now and then so the best answer is not always on the left.',(.9,.7,11.5,1.6),(.9,2.5,11.5,1))
    s5=slide(p,CREAM,'Say why the answer works',RUST,[('_____ fits because _____.',30,False,TEAL),('On your own, _____.',46,True,TEAL)],'TIP: This task should ask for the same skill as slide 2. Write a sample answer here in the notes, not on the slide.',bbox=(.95,1.75,11.4,3.6))
    b=[button(s1,'Start',.57,5.7,2.2,.85,GOLD,TEAL),button(s2,'Next',.97,5.95,2.2,.85,TEAL,CREAM),button(s3,'Go to the question',.97,5.95,3.9,.85,TEAL,CREAM),button(s4,'Best answer',.9,4.5,5,1.3,GOLD,TEAL,32),button(s4,'Other answer',6.6,4.5,5,1.3,GOLD,TEAL,32),button(s5,'Look at the clue again',.97,5.95,4.4,.85,TEAL,CREAM),button(s5,'Start over',5.65,5.95,2.4,.85,GOLD,TEAL)]
    for x,y in zip(b,[s2,s3,s4,s5,s3,s3,s1]):link(x,y)
for name,title,fn in [('Fox_Finished_Lesson','Why did the fox hide the letter?',lambda p:fox(p,True)),('Fox_First_Three_Slides','Fox practice',lambda p:fox(p,False)),('Lesson_Template','Five-slide lesson template',template)]:
    p=base(title);fn(p);p.save(os.path.join(ROOT,'downloads',name+'.pptx'));print(name)
