import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../environments/environment';

type Course={name:string;category:string;level:string;duration:string;description:string;topics:string[]};
@Component({selector:'cca-root',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./app.component.html'})
export class AppComponent {
  readonly phone=environment.academy.phonePrimary;
  readonly courses:Course[]=[
    {name:'PGDCA',category:'Diploma',level:'Diploma',duration:'Confirm with academy',description:'Post Graduate Diploma in Computer Applications with practical computer and office skills.',topics:['Computer fundamentals and operating systems','Office productivity and spreadsheets','Database concepts and practical SQL','Internet and digital applications','Programming and project work (confirm syllabus)']},
    {name:'DCA',category:'Diploma',level:'Diploma',duration:'Confirm with academy',description:'Computer fundamentals, office applications, internet and essential digital skills.',topics:['Computer fundamentals','Word processing and spreadsheets','Presentations, internet and email','Basic database and practical assignments']},
    {name:'Basic Computer Course',category:'Computer Skills',level:'Beginner',duration:'Confirm with academy',description:'Computer basics, Windows, files and folders, internet, email and everyday computer use.',topics:['Computer basics and operating system','Files, folders and keyboard skills','Word processing and spreadsheets','Internet, email and digital safety']},
    {name:'Data Entry Operator',category:'Computer Skills',level:'Beginner',duration:'Confirm with academy',description:'Typing, data accuracy, spreadsheet work and document handling.',topics:['Typing practice and accuracy','Spreadsheet data entry','Document and record handling','Data validation']},
    {name:'CPCT Hindi & English Typing',category:'Computer Skills',level:'Beginner',duration:'Confirm with academy',description:'Hindi and English typing practice with speed and accuracy development.',topics:['Keyboard layout and typing posture','Hindi typing practice','English typing practice','Speed, accuracy and mock practice']},
    {name:'MS Office',category:'Office & Accounting',level:'Beginner',duration:'Confirm with academy',description:'Microsoft Word, Excel, PowerPoint and office productivity.',topics:['Word documents and formatting','Excel worksheets, formulas and charts','PowerPoint presentations','Office productivity exercises']},
    {name:'Advanced Excel',category:'Office & Accounting',level:'Intermediate',duration:'Confirm with academy',description:'Formulas, functions, charts, pivot tables and reporting.',topics:['Formulas and functions','Sorting, filtering and validation','Charts and PivotTables','Reports and spreadsheet automation concepts']},
    {name:'Tally Prime with GST',category:'Office & Accounting',level:'Beginner',duration:'Confirm with academy',description:'Accounting basics, vouchers, GST entries, inventory and business reports.',topics:['Accounting fundamentals','Ledgers and voucher entries','Inventory and billing workflows','GST entries and reports']},
    {name:'AutoCAD',category:'Design',level:'Beginner',duration:'Confirm with academy',description:'Learn drafting tools and computer-aided design fundamentals.',topics:['Drawing interface and workspace','Drawing and modify commands','Layers, dimensions and annotations','Layouts and plotting']},
    {name:'Internet & Email',category:'Computer Skills',level:'Beginner',duration:'Confirm with academy',description:'Web browsing, email communication, online forms and safe internet use.',topics:['Browser and search skills','Email and attachments','Online forms and digital services','Digital safety and privacy']},
    {name:'Computer Fundamentals',category:'Computer Skills',level:'Beginner',duration:'Confirm with academy',description:'Hardware, software, operating systems and essential digital literacy.',topics:['Hardware and software','Operating systems and file management','Input, output and storage devices','Networking and internet basics']},
    {name:'Office Assistant Skills',category:'Office & Accounting',level:'Beginner',duration:'Confirm with academy',description:'Documents, spreadsheets, presentations and common office workflows.',topics:['Word documents and correspondence','Spreadsheets and basic reports','Presentations and email etiquette','File organisation and office workflows']}
  ];
  categories=['All Courses','Diploma','Computer Skills','Office & Accounting','Design'];
  search='';activeCategory='All Courses';selected:Course|null=null;menuOpen=false;chatOpen=false;chatQuestion='';chatMessages=[{from:'bot',text:'Namaste! Ask me about courses, fees, batch timings or admission.'}];name='';mobile='';chosenCourse='';trainingMode='Online or Classroom';
  get filtered(){return this.courses.filter(c=>(this.activeCategory==='All Courses'||c.category===this.activeCategory)&& (c.name+' '+c.description+' '+c.category).toLowerCase().includes(this.search.toLowerCase()));}
  wa(message:string){return 'https://wa.me/'+this.phone+'?text='+encodeURIComponent(message);}
  enquire(course=''){return this.wa('Hello Career Computer Academy, please share syllabus, fees and batch details'+(course?' for '+course:'')+'.');}
  submitEnquiry(){const msg='Hello Career Computer Academy, I would like to enquire about admission.\nName: '+this.name+'\nMobile: '+this.mobile+'\nCourse: '+(this.chosenCourse||'Please suggest a course')+'\nTraining mode: '+this.trainingMode+'\nPlease share syllabus, fees, batch timings and admission details.';window.open(this.wa(msg),'_blank','noopener');}
  aiProvider:'gemini'|'openai'='gemini';
  chatSending=false;
  async ask(){
    const q=this.chatQuestion.trim();
    if (!q || this.chatSending) return;

    this.chatMessages.push({from:'user',text:q});
    this.chatQuestion='';
    this.chatSending=true;

    if (!environment.aiApiUrl) {
      this.chatSending=false;
      this.chatQuestion=q;
      this.askFallback();
      return;
    }

    try {
      const response=await fetch(environment.aiApiUrl,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({message:q,provider:this.aiProvider})
      });
      const data=await response.json().catch(()=>({}));
      if (!response.ok) {
        throw new Error(data.error||'AI service is temporarily unavailable.');
      }
      this.chatMessages.push({from:'bot',text:data.answer||'No answer received. Please try again.'});
    } catch (error) {
      const message=error instanceof Error?error.message:'AI support is temporarily unavailable.';
      this.chatMessages.push({from:'bot',text:message+' You can also WhatsApp 79990 61439 or 91721 52822.'});
    } finally {
      this.chatSending=false;
    }
  }
  askFallback(){const q=this.chatQuestion.trim();if(!q)return;this.chatMessages.push({from:'user',text:q});this.chatQuestion='';const s=q.toLowerCase();let a='For confirmed fees, batch timings and seat availability, please call 79990 61439 or 91721 52822.';if(s.includes('course')||s.includes('list'))a='Courses include PGDCA, DCA, Basic Computer, Data Entry, CPCT Typing, MS Office, Advanced Excel, Tally Prime with GST, AutoCAD, Internet & Email and Office Assistant Skills.';else if(s.includes('fee')||s.includes('price'))a='Current fees are not published online. Please WhatsApp 79990 61439 for the latest fee details.';else if(s.includes('pgdca'))a='PGDCA is available in our catalogue. Ask the academy to confirm the current approved syllabus, duration and fees.';else if(s.includes('online')||s.includes('classroom'))a='Online and classroom training modes are offered. Contact the academy to confirm the current batch availability.';else if(s.includes('address')||s.includes('location'))a='Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh.';else if(s.includes('admission')||s.includes('join'))a='Use the Admission Enquiry form on this page or WhatsApp 79990 61439.';this.chatMessages.push({from:'bot',text:a});}
}
