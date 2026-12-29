"""Typeset the illustrated research brief. Optional dependency ReportLab 4."""
import argparse
from fractions import Fraction as Q
from math import sqrt
from pathlib import Path
import os
from datetime import datetime, timezone
import json

from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

from quantum_ruler import __version__
from quantum_ruler.geometry import down

ROOT = Path(__file__).resolve().parents[1]
R = json.loads((ROOT/'reports/atlas.json').read_text())
PL = json.loads((ROOT/'reports/experiment.json').read_text())
S = R['sources']
D = R['dimpy']
B = R['bpcb']
A = R['archive']
P = R['cftd']
GH = 'https://github.com/nazeeh111/quantum-ruler'
BASE = GH+'/blob/v'+__version__+'/'
W,H = 612,792
L,RX = 46,566
FULL = RX-L
REG, BOLD = 'PublicSans','PublicSansSemibold'
INK='#112631'
BODY='#203740'
GRAY='#4B616A'
BLUE='#005FA0'
COPPER='#985022'
SEA='#006A61'
GRID='#CBD8DD'
LIGHT='#EAF3F9'
TINT='#E2F2EF'
PAPER='#FAFBFB'
SNOW='#FFFFFF'
TOTAL=12

for name,file in [(REG,'Regular'),(BOLD,'SemiBold')]:
    fm.registerFont(TTFont(name,str(ROOT/'atlas/fonts'/f'PublicSans-{file}.ttf')))


def pct(x,n=1):
    return down(100*Q(str(x)),n)+'%'


def doc(name):
    return BASE+'docs/'+name+'.md'


class Pages:
    """Positions are measured from the top left in points."""
    def __init__(self,path):
        os.environ["SOURCE_DATE_EPOCH"]=str(int(datetime(2026,12,29,tzinfo=timezone.utc).timestamp()))
        self.c=Canvas(str(path),pagesize=(W,H),invariant=1,pageCompression=1)
        self.c.setTitle('Quantum Ruler | Where must entanglement reach?')
        self.c.setCreator("Quantum Ruler "+__version__)
        self.c.setAuthor('Quantum Ruler contributors')
        self.c.setSubject('A guide to spatial entanglement witnesses from neutron spectra')
        self.i=0
        self.lines=[]

    def tx(self,x,y,s,size=10,font=REG,col=BODY,align='left',maxw=None):
        c=self.c
        width=fm.stringWidth(s,font,size)
        if maxw is not None and width>maxw+0.02:
            raise ArithmeticError((self.i,s,width,maxw))
        if font in (REG,BOLD):
            bad=''.join(k for k in s if not fm.getFont(font).face.charWidths.get(ord(k)))
            if bad:
                raise ValueError('missing glyphs '+repr(bad))
        if align=='right':
            x-=width
        elif align=='center':
            x-=width/2
        if x<25 or x+width>W-25 or not 20<=y<=775:
            raise ArithmeticError((self.i,'off page',x,y,s))
        c.setFillColor(HexColor(col))
        c.setFont(font,size)
        c.drawString(x,H-y,s)
        self.lines.append((round(x,2),round(y,2),round(width,2),size,s))
        return width

    def ln(self,x,y,u,v,col=GRID,w=.6):
        self.c.setLineWidth(w)
        self.c.setStrokeColor(HexColor(col))
        self.c.line(x,H-y,u,H-v)

    def rect(self,x,y,w,h,col):
        self.c.setFillColor(HexColor(col))
        self.c.rect(x,H-y-h,w,h,stroke=0,fill=1)

    def dot(self,x,y,r,col=BLUE):
        self.c.setFillColor(HexColor(col))
        self.c.circle(x,H-y,r,stroke=0,fill=1)

    def para(self,y,s,x=L,w=FULL,size=10.9,lead=15.3,col=BODY,font=REG,bottom=719):
        line=''
        for word in s.split()+[None]:
            if word is None or fm.stringWidth((line+' '+word).strip(),font,size)>w:
                self.tx(x,y,line,size,font,col,maxw=w)
                if y>bottom:
                    raise ArithmeticError((self.i,'paragraph overflow',y,bottom,line))
                y+=lead
                line=word
            else:
                line=(line+' '+word).strip()
        return y

    def link(self,x,y,txt,url,size=8.6):
        wid=self.tx(x,y,txt,size,BOLD,BLUE)
        self.ln(x,y+2,x+wid,y+2,'#96BDD2',.45)
        self.c.linkURL(url,(x,H-y-3,x+wid,H-y+size),relative=0,thickness=0)
        return x+wid

    def start(self,field,tag,title):
        if self.i:
            self.end()
        self.i+=1
        self.lines=[]
        key=f'p{self.i}'
        self.c.bookmarkPage(key)
        self.c.addOutlineEntry(title,key)
        self.rect(0,0,W,H,PAPER)
        self.rect(L,29,25,11,BLUE)
        for i in range(5):
            x=L+3+i*4.6
            self.ln(x,29,x,35 if i%2==0 else 33,SNOW,1)
        self.tx(L+34,39,'Quantum Ruler',12.1,BOLD,INK)
        self.tx(RX,38,field.upper(),8.7,BOLD,GRAY,'right')
        self.ln(L,53,RX,53)
        self.tx(L,81,tag.upper(),9,BOLD,COPPER)
        self.tx(L,117,title,25.5,BOLD,INK,maxw=FULL)

    def end(self):
        # Check actual text boxes, including independently positioned columns.
        for i,(x,y,w,s,a) in enumerate(self.lines):
            for u,v,b,t,c in self.lines[:i]:
                if min(x+w,u+b)>max(x,u)+.5 and abs(y-v)<.82*min(s,t):
                    raise ArithmeticError(('overlap',self.i,a,c))
        self.ln(L,746,RX,746)
        self.tx(L,765,'Research brief     /     v'+__version__+'     /     29 December 2026',8.4,REG,GRAY)
        self.tx(RX,765,f'{self.i:02d}    /    {TOTAL}',8.7,BOLD,INK,'right')
        self.c.showPage()

    def sources(self,*pairs):
        x=L
        for label,url in pairs:
            x=self.link(x,729,label,url)+16
        if x-16>RX:
            raise ArithmeticError(('source width',self.i,x))

    def h(self,y,s,x=L):
        self.tx(x,y,s,14.4,BOLD,INK)

    def eq(self,y,s,hint):
        self.rect(L,y,FULL,58,LIGHT)
        self.rect(L,y,3,58,BLUE)
        self.tx(L+14,y+22,s,13.1,BOLD,BLUE,maxw=FULL-28)
        self.tx(L+14,y+43,hint,9.9,REG,GRAY,maxw=FULL-28)

    def table(self,y,head,rows,widths,ht=25,emphasis=-1,fs=10.3):
        if sum(widths)!=FULL:
            raise ValueError('incorrect table width')
        self.rect(L,y,FULL,23,INK)
        for i,row in enumerate([head]+rows):
            if i==1:
                y+=23
            elif i>1:
                y+=ht
            if i>0:
                self.rect(L,y,FULL,ht,(LIGHT if i-1==emphasis else SNOW if i%2 else '#F1F5F6'))
                self.ln(L,y+ht,RX,y+ht,GRID,.45)
            x=L
            for j,(w,val) in enumerate(zip(widths,row,strict=True)):
                col=SNOW if i==0 else BLUE if i-1==emphasis else BODY
                font=BOLD if i==0 or i-1==emphasis or j==0 else REG
                self.tx(x+9 if not j else x+w-9,y+(15.4 if i==0 else ht/2+3.65),
                        val,9.3 if not i else fs,font,col,'left' if j==0 else 'right',w-18)
                x+=w
        return y+ht

    def finish(self):
        self.end()
        if self.i!=TOTAL:
            raise ArithmeticError('page count')
        self.c.save()


def cover(p):
    p.start('Spatial entanglement in matter','Open instrument   /   Six magnetic materials',
            'Where must entanglement reach?')
    p.para(151,'A neutron experiment averages over many spins. It can still rule out entire ways of dividing a crystal into independent quantum groups, even when the groups change from one component of the state to another.',
           size=13.1,lead=18.3,bottom=194)
    p.rect(L,220,FULL,196,INK)
    p.tx(63,243,'DIMPY     /     TWO-EXCHANGE MODEL     /     70 mK     /     ZERO FIELD',8.8,BOLD,'#B1D2E9')
    r=D['ideal'][0]
    for x,val,lab in [(62,str(r['rectangle_columns']),'consecutive rungs'),
                      (229,str(r['depth_lower']),'spins in one group'),
                      (391,'124.57','nm, nominal span')]:
        p.tx(x,288,val,30.2,BOLD,SNOW)
        p.tx(x,308,lab,10.5,REG,'#D2E3ED')
    dx=481/179
    for i in range(180):
        x=65+dx*i
        col='#8ECCF5' if i<r['rectangle_columns'] else '#5B7784'
        p.ln(x,338,x,361,col,.63)
        for y in (338,361):
            p.dot(x,y,1.1,col)
        if i%5==4:
            p.ln(x,371,x,379 if (i+1)%30==0 else 375,col,.75)
    for k in (1,30,60,90,120,150,180):
        p.tx(65+(k-1)*dx,394,str(k),8.3,REG,'#D6E8F2','center')
    p.h(450,'Why this number is conditional')
    p.para(473,'The blue segment illustrates a minimum shared block in the fitted equilibrium ladder. Its position can vary. The calculation requires a particular spin model. It does not locate 334 individually identified spins in a real crystal.',bottom=523)
    p.h(548,'What the neutron summaries establish')
    p.para(573,'The published DIMPY channel maps leave the independent-chain question open. A matched experiment can resolve it without knowing the shared intensity scale. The calculations below specify the required margin and a control that exposes a false positive.',bottom=621)
    p.ln(L,638,RX,638)
    p.tx(L,658,'IN THIS BRIEF',8.9,BOLD,SEA)
    for x,y,label,page in [(L,681,'02   Meaning and proof',2),(L,699,'04   Measurements and controls',4),
                           (319,681,'06   Direction and distance',6),(319,699,'08   Temperature, field and branching',8)]:
        span=p.tx(x,y,label,10.1,BOLD,INK)
        p.c.linkRect('',f'p{page}',(x,H-y-2,x+span,H-y+12),relative=0,thickness=0)
    p.sources(('Instrument and code',GH),('Evidence ledger',doc('evidence')),('Shape proof',doc('geometry')),
              ('DIMPY spectra',S['dimpy'][0]))


def logic(p):
    p.start('Meaning of a certificate','Theory   /   Product decompositions','The location can change')
    p.para(147,'A factor is a group of spins with its own quantum state in a product description. A mixed state can have many descriptions as random choices of products. The test must hold in every such description. Inside any one factor we allow arbitrary entanglement.',bottom=193)
    p.rect(L,215,FULL,148,LIGHT)
    for i,g in enumerate(([0]*6+[1]*4+[2]*5,[2]*3+[1]*6+[0]*6)):
        y=248+65*i
        p.tx(L+15,y+10,'Component '+str(i+1),10.1,BOLD,INK)
        colors=[BLUE,SEA,COPPER]
        for j,num in enumerate(g):
            x=180+j*25.8
            col=colors[num]
            p.ln(x,y,x,y+18,col,1.1)
            for k in [y,y+18]:
                if j and g[j-1]==num:
                    p.ln(x-25.8,k,x,k,col,1.5)
                p.dot(x,k,3.4,col)
    p.para(382,'Each color in one component marks a group across both legs. The six-rung blue block moves. Real groups may also be disconnected.',size=9.8,lead=13.5,col=GRAY,bottom=403)
    p.h(437,'A lower bound on an unavoidable shape')
    p.para(461,'Give every spin the color of its factor. Let P(h) be the fraction of windows of h consecutive rungs with one color on all 2h sites, averaged over positions and mixture weights. The ladder theorem bounds it from a single energy limit.',bottom=501)
    p.eq(521,'P(h)  ≥  1  −  d / g  −  max(8, h − 1) × d / w        for h > 1',
         'd is the allowed energy above a bulk floor. g and w are costs of a split rung and a boundary.')
    p.para(602,'For one rung, omit the final term. In the 70 mK model, at least 96.89% of rung partners and 60.29% of all 64-rung windows share a factor. At 167 rungs the floor remains above 0.453%. The next length is unresolved.',bottom=647)
    p.para(667,'A shared factor need not leave its individual pairs entangled after the rest of the system is discarded. Page 5 gives an explicit example.',size=10.6,lead=15,col=SEA,font=BOLD,bottom=703)
    p.sources(('Full proof',doc('geometry')),('Direct static observable',doc('static')),('Result records',BASE+'reports/atlas.json'))


def thermal(p):
    p.start('DIMPY   /   Ladder','Equilibrium prediction   /   Zero field','How much length survives uncertainty?')
    p.para(147,'Use leg exchange between 1.36 and 1.48 meV and rung exchange between 0.80 and 0.84 meV. These fitted ranges are hypotheses. The estimates below cover the entire rectangle for an even periodic spin-half ladder in the bulk limit.',bottom=191)
    rows=[]
    for j,(a,b) in enumerate(zip(D['ideal'],D['illustrative'],strict=True)):
        rows.append((['70 mK','100 mK','1.50 K'][j],str(a['rectangle_columns']),str(a['depth_lower']),
                     str(b['rectangle_columns']),str(b['depth_lower'])))
    p.table(209,('Temperature','Ideal rungs','Ideal depth','Stress rungs','Stress depth'),
            rows,[109,95,99,109,108],ht=27,emphasis=0)
    p.para(337,'Depth counts spins in one factor. The stress case allows a collinear Dzyaloshinskii–Moriya interaction up to 0.026 meV per leg bond and an extra energy allowance of 0.0045 meV per spin. These totals have not been verified for a specific specimen.',size=10.1,lead=14,col=GRAY,bottom=376)
    p.h(409,'Why a short tile can constrain a macroscopic crystal')
    p.para(434,'Reflect a column and its time reverse to compare the whole system with small periodic rings. A split rung costs at least g = 0.030558 above the bulk floor in leg-exchange units. In a second reflection, mirror one leg onto the other. A color break now costs surface energy. Charging disjoint breaks gives w = 0.1632595.',bottom=495)
    p.para(514,'An explicit trial state and a bound on the thermal entropy give d below 0.000948508 at 70 mK. The comparison uses integer checks of all 4,714,154 symmetry classes in the central sector of the 32-spin ring. The optimization that proposed the trial can be replaced without changing the verification.',bottom=575)
    p.h(611,'Two-site states give a different map')
    p.para(635,'In the ideal 70 mK model the nearest leg and rung concurrence floors are 0.27932 and 0.00967. A positive concurrence means the two-spin state is entangled. The short diagonals are separable by the sublattice sign and rotation symmetries. These last symmetries may fail under extra interactions.',bottom=696)
    p.sources(('Exchange fit',S['dimpy'][0]),('70 mK setting',S['dimpy'][1]),('Thermal proof',doc('thermal')),
              ('Numerical checks',doc('numerics')))


def experiment(p):
    p.start('DIMPY   /   Measurements','Experimental design   /   Relative gain','How to rule out independent legs')
    p.para(147,'Let A and B be identical spin probes on opposite legs. If each leg is independent in every component, its fluctuations add. The quantum Fisher information of A minus B, divided by four, can never exceed the variance of A plus B.',bottom=190)
    p.eq(210,'Odd lower limit × tanh²(E / 2kT)   >   (1 + t) × even upper limit',
         'E is a true energy floor, T a temperature ceiling, k the Boltzmann constant and t an even-tail cap.')
    p.para(293,'Use thermal spin-only response in symmetrized units. Take E = 0.25 meV and allow missing even weight up to 20% of the seen even intensity. These are design choices. The ratio of corrected intensities must strictly exceed the following sufficient targets.',bottom=337)
    rows=[t for t in PL['parity_requirements'] if t['minimum_energy_meV']=='.25']
    p.table(357,('Temperature','0.07 K','0.50 K','1.50 K','2.50 K','4.00 K'),
            [('Odd / even',*[t['odd_over_even_must_exceed'] for t in rows if t['temperature_K']!='.1'])],
            [110,82,82,82,82,82],28,0)
    p.h(442,'A phase control is essential')
    p.para(466,'At h = 0.5, k = 0 in reciprocal lattice units, aim for l = 0.98464 and −0.72184. These are nominal odd and even centers. Interleave settings reflected about each parity phase, matching the underlying spin responses. Bound interference whenever cancellation cannot be demonstrated.',bottom=521)
    p.para(541,'A simulated separable thermal state gives a false positive when only the squared geometric leakage is corrected. The instrument now permits full coherent interference by default. Unmeasured even elastic or high-energy weight also needs an upper bound.',bottom=590)
    p.h(613,'A second experiment tests missing weight')
    p.para(637,'At 100 mK the ideal model requires an odd first-moment ratio of at least 4.42365 between π and zero. If the single-mode fit bounds the actual peak ratio by 4.16, at least 5.96% of the moment at π lies outside the peak. A 6.34% upward shift of the allowed peak ratio erases the guarantee. The fit does not exclude that bias.',bottom=704)
    p.sources(('Peak fit',S['dimpy'][2]),('Moment proof',doc('pole')),('Experiment plan',doc('experiments')),
              ('Interference control',doc('interference')))


def controls(p):
    p.start('Validation   /   Physical controls','Constructed states   /   No experimental claim','When every tested pair is separable')
    p.para(147,'The instrument should be able to detect a connection across two rows even if all the reduced pairs across those rows are separable. We built two examples that meet that test.',bottom=189)
    p.h(211,'1   A static measurement')
    p.para(235,'Make a ring of sixteen rungs from two eight-rung states. Average over independent spin rotations on the tiles and over translations. The most negative cross-leg dot product is about −0.24229. All cross-leg pairs are rotationally invariant and above the −0.25 entanglement threshold.',bottom=289)
    p.eq(309,'Test energy   =   mean leg dot product  +  (10 / 37) × mean rung dot product',
         'A nonnegative weighted sum W of the two neutron channels gives the same test as energy = 141/148 − W.')
    p.para(393,'An independent-leg explanation requires energy at least −0.46045. Our control gives a weighted signal between 1.415053 and 1.417054. Even using its lower end forces over 6.21% of rung partners into a common factor on average.',bottom=434)
    p.h(461,'2   A distance selected with twelve settings')
    p.rect(L,475,FULL,105,LIGHT)
    for row,desc in [(0,'Even grid'),(1,'Odd grid')]:
        y=500+31*row
        p.tx(L+15,y+3,desc,10,BOLD,INK)
        p.ln(148,y,541,y,'#94ABBC')
        for i in range(12):
            x=148+i*393/12
            p.dot(x,y,4.05 if i%2==row else 1.9,(SEA if row==0 else BLUE) if i%2==row else '#91AAB6')
    for i,label in [(0,'0'),(3,'π / 2'),(6,'π'),(9,'3π / 2'),(12,'2π')]:
        p.tx(148+i*393/12,560,label,9,REG,GRAY,'center')
    p.para(606,'Compare the thermally filtered odd-grid mean with the full even-grid mean. The phases cancel every displacement except odd multiples of six. A violation forces a shared factor spanning at least six steps. The actual distance could also be 18, 30 or another odd multiple.',bottom=654)
    p.para(671,'A chain of four-spin singlets passes this test with 3–7% intensity mixing. The targeted pair marginals remain separable. Removing the even-tail bound removes the decision.',size=10.5,lead=14.2,font=BOLD,col=SEA,bottom=706)
    p.sources(('Static example',doc('static')),('Grids proof',doc('grids')),('Model input',BASE+'examples/comb.json'),
              ('Code and tests',GH+'/tree/v'+__version__+'/tests'))


def directions(p):
    p.start('KCuF3   /   Spectral peak','Published value   /   Sensitivity analysis','How many spins does a peak require?')
    p.para(147,'At 6 K a later analysis of KCuF3 reports a normalized Fisher density of 3.72 ± 0.14 at the antiferromagnetic chain momentum. A single spin direction and a calibrated average over three directions obey different bounds.',bottom=191)
    p.h(218,'What the theorem uses')
    p.para(242,'For each orthogonal spin direction add both spatial quadratures of the Fisher information and divide by the number of spin halves. Average over the specified directions. Each row below assumes a valid lower bound on that observable.',bottom=289)
    settings=R['kcuf3']['rows']
    rows=[]
    for idx,label in [(1,'One error'),(2,'Two errors'),(4,'Two errors, 90% scale'),(6,'Two errors, 80% scale')]:
        row=settings[idx]
        rows.append((label,row['density_lower'][:5],*[str(r['depth_lower']) for r in row['bounds']]))
    p.table(304,('Assumption','Density','1 axis','2 axes','3 axes'),rows,
            [197,78,75,85,85],26,1)
    p.para(449,'The last three columns give minimum factor sizes. Subtract the indicated multiple of the printed error, then multiply by the scale. The assumptions have no assigned confidence level.',size=10,lead=14.1,col=GRAY,bottom=483)
    p.h(507,'Where the extra information comes from')
    p.para(531,'Complementary spin directions constrain each other. The largest three-direction density is at most (k + 4) / 3 for even k. For odd k above one, subtract 2 / (3k). The single-site cap is 2 / 3. These inequalities apply at arbitrary spatial phases and allow irregular factors.',bottom=582)
    p.para(606,'On the nominal copper grid, five spins must span about 7.03 Å or more. They need not all be on the same chain. A uniform average transverse to the chains would give a separate within-chain count.',bottom=645)
    p.para(669,'The experiment masked energies below 4 meV and scaled the inelastic sum to 0.75. Missing magnetic weight and polarization corrections can change these readings.',font=BOLD,size=10.5,col=SEA,lead=14.6,bottom=703)
    p.sources(('Reported value',S['kcuf3'][0]),('Original reduction',S['kcuf3'][1]),('Correction',S['kcuf3'][2]),
              ('Grid parameters',S['kcuf3'][3]),('Proof',doc('directions')))


def triangular(p):
    p.start('KYbSe2   /   Triangular layers','Published values   /   Sensitivity analysis','Beyond a triangular patch')
    p.para(147,'Can every quantum group fit inside one layer with diameter below three nearest-neighbor spacings? We enumerated 329 possible shapes with four to nine sites, including disconnected sets. Smaller groups obey analytic limits.',bottom=190)
    p.rect(L,210,FULL,153,LIGHT)
    ox,oy=157,281
    for b in range(-2,3):
        for a in range(-5,6):
            def site(i,j):
                return ox+24*(i-j/2),oy+24*sqrt(.75)*j
            x,y=site(a,b)
            if not 55<x<261:
                continue
            for da,db in [(1,0),(0,1),(1,1)]:
                u,v=site(a+da,b+db)
                if b+db<=2 and 55<u<261:
                    p.ln(x,y,u,v,'#AFC4CF')
            p.dot(x,y,2.35,'#708F9D')
    p.ln(133,281,205,281,BLUE,2.5)
    for x in [133,205]:
        p.dot(x,281,4.8)
    p.tx(169,344,'Three spacings',9.5,BOLD,BLUE,'center')
    p.tx(284,234,'WHAT THE LINE MEANS',8.8,BOLD,BLUE)
    p.para(258,'If the factor stays in one layer, a diameter bound requires two sites at least this far apart. They need not be directly entangled as a pair. A factor touching two layers also escapes the tested class.',x=284,w=257,size=10.5,lead=14.8,bottom=347)
    p.h(397,'An upper limit for every small patch')
    p.table(415,('Diameter below','One axis','Two axes','Three axes'),
            [('√7 times the spacing','4.51','3.14','2.51'),('3 times the spacing','5.15','3.42','2.82')],
            [196,102,108,114],26,1)
    p.para(514,'At the K point (1/3, 1/3), the reported 0.3 K value is 3.4 ± 0.2. With a defensible three-axis floor of 3.20, one group must have at least six spins and exceed the small-patch restriction. At 2.88 the same conclusion holds. With only two equal axes, 3.20 clears the weaker √7 test.',bottom=571)
    p.para(598,'The patch proof covers every true momentum within ±0.025 reciprocal units in each coordinate. The experimental bin alone cannot guarantee that support. The background, spin directions, g factors and absolute scale need independent control.',bottom=640)
    p.para(666,'At 2 K the reported 0.82 ± 0.04 would still detect entanglement for a true three-axis floor above 2 / 3. A single-axis reading remains inconclusive.',size=10.5,lead=14.2,col=SEA,font=BOLD,bottom=702)
    p.sources(('Spectra and settings',S['kybse2'][0]),('Published study',S['kybse2'][1]),
              ('Patch checker',BASE+'tools/triangular.py'),('Proof',doc('directions')))


def copper(p):
    p.start('Copper nitrate   /   Dimer pairs','Archive replay   /   Fit sensitivity','How many bonds carry entanglement?')
    p.para(147,'The intradimer spin dot product in a 0.3 K neutron fit is −0.9 ± 0.2. A pair of spin halves cannot go below −0.75. The central value demands a calibration check. Suppose the total error, including model bias, is at most 0.40.',bottom=195)
    p.eq(211,'Allowed dot product    [−0.75, −0.50]       |       At least half of the pairs',
         'A separable pair has singlet weight at most 1/2. Here the mean singlet weight is at least 3/4.')
    p.h(302,'One temperature curve, one unknown gain')
    left,right=78,535
    x=lambda t:left+(right-left)*t/7.5
    y=lambda f:459-147*f/.8
    for v in (0,.25,.5,.75):
        p.ln(left,y(v),right,y(v),COPPER if v==.25 else GRID,.85)
        p.tx(left-6,y(v)+3,f'{v:g}',8.6,REG,GRAY,'right')
    for t in range(8):
        p.tx(x(t),474,str(t),8.4,REG,GRAY,'center')
    p.tx(right,474,'K',8.4,BOLD,GRAY)
    for r in A['rows']:
        u=x(r['kelvin'])
        p.ln(u,y(r['lower']),u,y(r['upper']),BLUE,2.5)
        for v in [r['lower'],r['upper']]:
            p.ln(u-5,y(v),u+5,y(v),BLUE,1.6)
    p.para(497,'Blue intervals show the negative of the dimer dot product. Assume two printed errors per table entry, a shared gain and the cold constraint above. The intervals stay above the pair threshold through about 3 K.',size=10.2,col=GRAY,lead=14.4,bottom=535)
    p.para(558,'Near 7 K the gain-independent upper bound is 0.247014. With equivalent, rotationally invariant dimers this implies separability of the dimer marginals. A 1.21% change in the warm-to-peak ratio could erase this result.',bottom=598)
    p.h(622,'A conditional operational consequence')
    p.para(646,'For a cut through all dimers, two recurrence rounds and hashing can distill at least 0.0504 ideal Bell pairs per original dimer per independent copy. This allows correlations among dimers in one specimen. It requires ideal local operations on each side of the cut and many independent copies of the crystal.',bottom=704)
    p.sources(('Original fit',S['copper_nitrate'][0]),('Tutorial',S['copper_nitrate'][2]),
              ('Data', 'https://github.com/asche1/EntanglementWitnessesTutorial/tree/9b1d5ebeb066cd1de029c0edf9eedb516d6f7274'),
              ('Earlier detection','https://arxiv.org/abs/quant-ph/0410138'),('Protocol proof',doc('matching')))


def field(p):
    p.start('BPCB   /   Field dependence','Equilibrium prediction   /   Strong-rung ladder','Across the critical field')
    p.para(147,'BPCB has a fitted zero-temperature critical field of 6.66 ± 0.06 tesla along the b axis. The neutron experiment sampled both sides. Can opposite spins on a rung stay entangled as the magnetization turns on?',bottom=193)
    p.h(219,'Lower bounds on mean rung concurrence at 0.35 K')
    x=lambda h:86+448*(h-6)
    y=lambda c:414-172*c/.8
    p.rect(x(6.60),242,x(6.72)-x(6.60),172,'#F5E6D7')
    for j in range(5):
        p.ln(x(6),y(.2*j),x(7),y(.2*j),GRID)
        p.tx(x(6)-10,y(.2*j)+3,f'{j/5:g}',9.1,REG,GRAY,'right')
    for row in B['settings'][:5]:
        h=float(Q(row['field_T']))
        c=float(row['mean_concurrence_lower'])
        p.ln(x(h),414,x(h),y(c),BLUE,1.2)
        p.dot(x(h),y(c),4.4)
        p.tx(x(h),y(c)-10,down(Q(row['mean_concurrence_lower']),3),9.5,BOLD,BLUE,'center')
        p.tx(x(h),431,f'{h:.2f} T',9.2,REG,GRAY,'center')
    p.para(458,'The tan band marks the reported critical-field interval. The blue points are conditional model bounds at the measured fields. Finite temperature rounds the response.',size=10.2,lead=14.2,col=GRAY,bottom=490)
    p.para(513,'A free-energy comparison with a weaker rung exchange guarantees concurrence above 0.392 throughout 6–7 T. At 6.5 T the floors remain above 0.466 at 0.75 K and 0.199 at 2.5 K. Lower bounds by themselves cannot show a decrease.',bottom=554)
    p.h(582,'How to establish a change')
    p.para(606,'At 17 T and 0.35 K, the same model gives an upper bound of 0.000016231. This high-field extrapolation and the low-field lower bounds are disjoint. Magnetometry near saturation could replace the extrapolation if axial symmetry is established.',bottom=657)
    p.para(676,'Assumed exchange ranges in kelvin are 3.51–3.57 along the legs and 12.61–12.73 on rungs, with magnetic g between 2.13 and 2.19.',size=10.4,col=SEA,font=BOLD,bottom=705)
    p.sources(('Measured settings',S['bpcb'][0]),('Exchange values',S['bpcb'][1]),('ISIS catalogue',S['bpcb'][2]),
              ('Finite-temperature proof',doc('thermal')))



def four(p):
    p.start('BPCB   /   Four-spin marginals','A stronger question   /   Two fitted models','Four spins after tracing out the rest')
    p.para(147,'Pick two neighboring rungs. Discard every other spin. Could the four spins left be described as a mixture of states, each split into two independent groups? We allow the grouping to change from term to term.',bottom=194)
    p.rect(L,209,FULL,104,TINT)
    for i,group in enumerate([(0,),(1,),(2,),(3,),(0,1),(0,2),(0,3)]):
        x=83+i*74.1
        p.ln(x-14,237,x+14,237,'#88AFA6')
        p.ln(x-14,265,x+14,265,'#88AFA6')
        for a in [-14,14]:
            p.ln(x+a,237,x+a,265,'#88AFA6')
        for j in range(4):
            p.dot(x-14+28*(j//2),237+28*(j%2),5.3,BLUE if j in group else COPPER)
        p.tx(x,295,'1 + 3' if i<4 else '2 + 2',9.2,BOLD,INK,'center')
    p.para(335,'Each drawing shows one of the seven possible splits. Blue and copper label independent groups. A common inequality tests every split and every mixture of them.',size=10.2,lead=14.3,col=GRAY,bottom=360)
    p.h(396,'How much of each four-spin state must be genuine?')
    rows=[]
    for i in [0,2,3,4]:
        r=B['settings'][i]
        other=B['anisotropic'][i+1]
        rows.append((f"{float(Q(r['field_T'])):g} T",pct(r['four_spin_weight_lower'],2),
                     pct(other['four_spin_weight_lower'],2),down(Q(other['biseparable_margin_K']),5)+' K'))
    p.table(414,('Field at 0.35 K','Isotropic','Anisotropic','Anisotropic margin'),rows,
            [127,100,112,181],24,2)
    p.para(555,'The percentages bound the minimum weight remaining after removing as much of the state as possible in mixtures of splits. Both uniform models force genuine entanglement on each translated plaquette across 6–7 T. Neighboring plaquettes overlap.',bottom=607)
    p.para(625,'One published anisotropy fit allows opposite exchange twists on the two legs. The bound covers every common axis. At 7 T, unmodeled effects costing just 0.00284 K per spin could erase the guarantee. Other mechanisms also fit the experiment.',bottom=674)
    p.para(692,'These predictions can be challenged with magnetic polarization and static bond measurements.',size=10.2,col=SEA,font=BOLD,bottom=710)
    p.sources(('Anisotropy study',S['bpcb'][3]),('All seven cuts',doc('plaquettes')),('Orientation proof',doc('twists')),
               ('Direct test',BASE+'quantum_ruler/plaquettes.py'))


def square(p):
    p.start('CFTD   /   Square lattice','Equilibrium prediction   /   Spatial topology','When paths and loops are insufficient')
    p.para(147,'An entangled group could contain hundreds of spins and still fit along a winding path. A branching test asks a different question. Must one site share a quantum factor with at least three nearest neighbors?',bottom=192)
    p.rect(L,212,FULL,155,TINT)
    for a in range(9):
        for b in range(5):
            x,y=66+24*a,237+25*b
            if a<8:
                p.ln(x,y,x+24,y,'#ABC9C5')
            if b<4:
                p.ln(x,y,x,y+25,'#ABC9C5')
            p.dot(x,y,2.35,'#83A9A7')
    for x,y in [(138,287),(162,262),(162,312)]:
        p.ln(162,287,x,y,SEA,2.8)
        p.dot(x,y,5.5,SEA)
    p.dot(162,287,5.7,SEA)
    p.tx(300,240,'ONE JUNCTION',9.1,BOLD,SEA)
    p.para(264,'Draw an edge when neighboring spins have the same factor label. This is a statement about the whole decomposition. The edges need not be entangled two-spin states.',x=300,w=241,size=10.8,lead=15.3,bottom=345)
    p.h(401,'A threshold with no model temperature')
    p.para(425,'Add the dot products of every nearest-neighbor pair once and divide by the number of spins. If all components use paths and cycles alone on an even periodic square net, this quantity is at least −0.58408. Only a static scalar average is needed to test that inequality.',bottom=470)
    rows=[]
    for i in [0,1,2,3,4,5]:
        r=P[i]
        bound=r['decision']=='excluded'
        rows.append((str(float(Q(r['temperature_K']))).removesuffix('.0')+' K',
                     '0.46' if i%2 else '0',pct(r['junction_sites_lower'],2) if bound else 'Open',
                     pct(r['sites_in_branched_components_lower'],2) if bound else 'Open'))
    p.table(492,('Temperature','DM cap (meV)','Junctions','Sites in branched groups'),rows,
            [112,114,104,190],21,0,9.9)
    p.para(667,'Here the energy comes from fitted exchanges and equilibrium, with a collinear anisotropy stress case. The 8 K row uses a separate fit. All percentages are lower bounds on site fractions averaged over components.',size=10.1,col=GRAY,lead=14.4,bottom=706)
    p.sources(('Polarized spectra',S['cftd'][0]),('Earlier fit',S['cftd'][1]),('Branching proof',doc('plane')))


def reproduce(p):
    p.start('Reproduction   /   Version '+__version__,'Independent checks   /   Release contents','How to challenge a result')
    p.para(148,'Start from the reported measurement and try to keep the forbidden structure alive. A negative result leaves the question open. A positive one is only as reliable as its bounds on noise, calibration and the physical response.',bottom=194)
    blocks=[
        ('01','Inspect the evidence','The ledger links each setting and scalar to the primary paper. For copper nitrate, the release verifies the two processed tables against a pinned upstream revision. The 68-bin replay keeps all 24 negative bins.'),
        ('02','Check the inequalities','For interval data the solver exports rational numbers. A separate verification path checks a feasible completion and lower-bound multipliers, or a contradiction. It does not need to rerun the optimizer.'),
        ('03','Challenge the physics','Try the short-ring example and the separable interference control. Both must remain unresolved. Recheck the actual scattering conventions before reusing any signal. Scientific priority and experimental validation require further scrutiny.')]
    y=227
    for num,head,body in blocks:
        p.ln(L,y-14,RX,y-14)
        p.tx(L,y+7,num,19,BOLD,BLUE)
        p.h(y+6,head,L+53)
        p.para(y+28,body,x=L+53,w=FULL-53,size=10.5,lead=14.5,bottom=y+76)
        y+=104
    p.rect(L,533,FULL,113,INK)
    p.tx(62,554,'FROM THE SOURCE DIRECTORY',8.5,BOLD,'#A9D6F8')
    for i,cmd in enumerate(['python -m tools.fetch_archive','python -m tools.replay',
                            'python -m unittest discover -v','python -m tools.verify all']):
        p.tx(62,576+17*i,cmd,10.2,'Courier',SNOW)
    p.para(671,'The full numerical check needs NumPy and a C++17 compiler supporting 128-bit integers. The standalone atlas runs locally. All detailed proofs and limitations are included with the open source.',size=10.5,lead=14.5,bottom=704)
    p.sources(('Source and installation',GH),('Release '+__version__,GH+'/releases/tag/v'+__version__),
              ('Full evidence',doc('evidence')),('Numerical verification',doc('numerics')))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path,nargs='?',default=ROOT/'docs'/'quantum-ruler.pdf')
    target=parser.parse_args().output
    p=Pages(target)
    for make in (cover,logic,thermal,experiment,controls,directions,triangular,copper,field,four,square,reproduce):
        make(p)
    p.finish()
    print('Typeset',p.i,'pages',target.stat().st_size,'bytes')


if __name__=='__main__':
    main()
