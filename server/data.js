export const departments=[
['Cardiology','Cardiac consultations and heart care.','cardiology',true],
['Orthopaedics','Bone, joint and spine care.','orthopaedics',true],
['Obstetrics & Gynaecology','Women’s health and maternity care.','maternity',true],
['Paediatrics & Neonatology','Care for children and newborns.','paediatrics',true],
['General Medicine','General consultations and ongoing care.','hero'],
['General Surgery','Surgical consultations and treatment planning.','theatre'],
['Critical Care & ICU','Intensive care services.','emergency'],
['Nephrology & Urology','Kidney and urinary health care.','hero'],
['Neurology & Neurosurgery','Care for conditions affecting the nervous system.','theatre'],
['Gastroenterology','Digestive health consultations.','hero'],
['Pulmonology','Respiratory health care.','hero'],
['IVF & Fertility','Fertility care consultations.','maternity'],
['Dermatology','Skin health consultations.','hero'],
['Radiology & Lab','Imaging and laboratory services.','theatre']
].map(([name,short_desc,image,is_featured=false],i)=>({id:i+1,name,slug:name.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-'),short_desc,image,is_featured,category:'Clinical care'}));
export const doctors=departments.map(d=>({id:d.id,slug:'consultant-'+d.slug,role_title:'Consultant — '+d.name,department_id:d.id,department:d.name,department_slug:d.slug,availability_label:'Contact care desk for OPD timings',sunday_clinic:false,focus_areas:d.short_desc}));
export const packages=['primary','advanced','premium'].flatMap(t=>['General Wellness','Cardiac Screening','Diabetes Screening'].map((n,i)=>({slug:t+'-'+i,name:n+' · '+t[0].toUpperCase()+t.slice(1),tier:t,summary:'Enquire with the care desk for confirmed inclusions and pricing.',included_tests:null})));
