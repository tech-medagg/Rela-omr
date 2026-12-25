export const departments=[
['Cardiology','Cardiac consultations and heart care.','maternity',true],
['Orthopedic Treatment','Bone, joint and spine care.','orthopaedics',true],
['Gynecology Treatment','Women’s health and maternity care.','consultation',true],
['Pediatric Treatment','Care for children and newborns.','paediatrics',true],
['General Medicine','General consultations and ongoing care.','consultation'],
['Neuro Surgery','Specialist care for conditions affecting the brain and nervous system.','cardiology'],
['Liver Transplant','Liver and transplant consultations with coordinated specialist care.','theatre'],
['General Surgery Treatment','Surgical consultations and treatment planning.','theatre'],
['Emergency and Trauma Care','Emergency assessment and trauma support.','emergency'],
['Urology & Kidney Transplantation','Kidney, urinary and transplant consultations.','consultation'],
['Intensive care','Critical care support for patients who need close monitoring.','emergency'],
['Nephrology & Urology','Kidney and urinary health consultations.','consultation']
].map(([name,short_desc,image,is_featured=false],i)=>({id:i+1,name,slug:name.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-'),short_desc,image,is_featured,category:'Clinical care'}));
export const doctors=departments.map(d=>({id:d.id,slug:'consultant-'+d.slug,role_title:'Consultant — '+d.name,department_id:d.id,department:d.name,department_slug:d.slug,availability_label:'Contact care desk for OPD timings',sunday_clinic:false,focus_areas:d.short_desc}));
export const packages=['primary','advanced','premium'].flatMap(t=>['General Wellness','Cardiac Screening','Diabetes Screening'].map((n,i)=>({slug:t+'-'+i,name:n+' · '+t[0].toUpperCase()+t.slice(1),tier:t,summary:'Enquire with the care desk for confirmed inclusions and pricing.',included_tests:null})));
