(function(){
  const data=window.ENGLISH_VOCABULARY_DATA;
  if(!data?.records) return;

  const importedAt='2026-11-04T00:00:00+08:00';
  const rows=`
Internal Medicine|内科|internal-medicine|A medical specialty for preventing, diagnosing, and treating adult diseases.
Cardiology|心脏科|internal-medicine|The medical specialty concerned with the heart and blood vessels.
Respiratory Medicine|呼吸系统专科|internal-medicine|The medical specialty concerned with the lungs and breathing; also called pulmonology.
Gastroenterology|肠胃科|internal-medicine|The medical specialty concerned with the digestive system.
Hepatology|肝脏专科|internal-medicine|The medical specialty concerned with the liver and related organs.
Endocrinology|内分泌科|internal-medicine|The medical specialty concerned with hormones and glands.
Nephrology|肾脏科|internal-medicine|The medical specialty concerned with the kidneys.
Neurology|神经内科|internal-medicine|The medical specialty concerned with the brain, nerves, and nervous system.
Rheumatology|风湿免疫科|internal-medicine|The medical specialty concerned with joints, autoimmune conditions, and inflammatory diseases.
Haematology|血液科|internal-medicine|The medical specialty concerned with blood and blood-forming organs.
Oncology|肿瘤科|internal-medicine|The medical specialty concerned with cancer.
Infectious Diseases|传染病科|internal-medicine|The medical specialty concerned with infections and their treatment.
Geriatric Medicine|老年医学科|internal-medicine|Medical care focused on the health needs of older adults.
Dermatology|皮肤科|internal-medicine|The medical specialty concerned with skin, hair, and nails.
General Surgery|普通外科|surgical-specialties|A surgical specialty covering common operations involving the abdomen and other body areas.
Cardiothoracic Surgery|心胸外科|surgical-specialties|Surgery involving the heart, lungs, and chest.
Neurosurgery|神经外科|surgical-specialties|Surgery involving the brain, spine, and nervous system.
Orthopaedic Surgery|骨科|surgical-specialties|Surgery involving bones, joints, muscles, and related structures.
Plastic Surgery|整形外科|surgical-specialties|Surgery to restore, reconstruct, or alter body structures.
Vascular Surgery|血管外科|surgical-specialties|Surgery involving arteries, veins, and lymphatic vessels.
Urology|泌尿外科|surgical-specialties|The medical and surgical specialty concerned with the urinary tract and male reproductive system.
Colorectal Surgery|结直肠外科|surgical-specialties|Surgery involving the colon, rectum, and anus.
Paediatric Surgery|小儿外科|surgical-specialties|Surgery for infants, children, and adolescents.
Transplant Surgery|器官移植外科|surgical-specialties|Surgery that replaces an organ or tissue with a donated one.
Otolaryngology|耳鼻喉科|ent-eye|The medical specialty concerned with the ear, nose, throat, head, and neck.
Rhinology|鼻科|ent-eye|The subspecialty concerned with the nose and sinuses.
Otology|耳科|ent-eye|The subspecialty concerned with the ear and hearing.
Laryngology|喉科|ent-eye|The subspecialty concerned with the larynx, voice, and throat.
Ophthalmology|眼科|ent-eye|The medical specialty concerned with eyes and vision.
Optometry|验光及视力保健（非医学专科）|ent-eye|A health profession focused on vision testing and eye care; it is not a medical specialty.
Obstetrics|产科|obstetrics-gynaecology|The medical specialty concerned with pregnancy, childbirth, and postpartum care.
Gynaecology|妇科|obstetrics-gynaecology|The medical specialty concerned with the female reproductive system.
Obstetrics and Gynaecology|妇产科|obstetrics-gynaecology|The combined specialty of pregnancy care and female reproductive health.
Reproductive Medicine|生殖医学|obstetrics-gynaecology|The medical field concerned with fertility and reproductive health.
Fertility Medicine|生育医学|obstetrics-gynaecology|The medical field concerned with helping people conceive and have children.
Maternal-Fetal Medicine|母胎医学|obstetrics-gynaecology|A subspecialty focused on high-risk pregnancy and the health of parent and fetus.
Urogynaecology|妇科泌尿学|obstetrics-gynaecology|A subspecialty concerned with pelvic floor and urinary conditions in women.
Paediatrics|儿科|paediatrics|The medical specialty concerned with the health of infants, children, and adolescents.
Paediatric Cardiology|小儿心脏科|paediatrics|The specialty concerned with heart conditions in children.
Paediatric Neurology|小儿神经科|paediatrics|The specialty concerned with nervous system conditions in children.
Paediatric Endocrinology|小儿内分泌科|paediatrics|The specialty concerned with hormone and growth conditions in children.
Neonatology|新生儿科|paediatrics|The specialty concerned with newborn infants, especially ill or premature babies.
Developmental Paediatrics|儿童发展专科|paediatrics|The specialty concerned with child development, learning, and behaviour.
Orthopaedics|骨科|musculoskeletal-rehabilitation|The medical specialty concerned with the musculoskeletal system.
Sports Medicine|运动医学|musculoskeletal-rehabilitation|Medical care for exercise, physical activity, and sports injuries.
Rehabilitation Medicine|康复医学|musculoskeletal-rehabilitation|Medical care that helps people regain function after illness, injury, or disability.
Physical Medicine|物理医学|musculoskeletal-rehabilitation|A field using physical methods to improve function and reduce disability.
Pain Medicine|疼痛医学|musculoskeletal-rehabilitation|The medical specialty concerned with assessing and treating pain.
Podiatry|足病治疗|musculoskeletal-rehabilitation|Healthcare focused on the feet, ankles, and lower limbs.
Psychiatry|精神科|mental-health|The medical specialty concerned with mental health conditions.
Child and Adolescent Psychiatry|儿童及青少年精神科|mental-health|Psychiatry focused on the mental health of children and teenagers.
Geriatric Psychiatry|老年精神科|mental-health|Psychiatry focused on the mental health of older adults.
Addiction Medicine|成瘾医学|mental-health|Medical care for substance use and other addictive disorders.
Clinical Psychology|临床心理学|mental-health|A health profession focused on assessing and treating mental and behavioural conditions.
Neuropsychiatry|神经精神医学|mental-health|A field linking neurological conditions with mental health and behaviour.
Family Medicine|家庭医学科|other-medical|Comprehensive medical care for people of all ages and families.
General Practice|全科医疗|other-medical|Primary medical care for common health problems and ongoing health needs.
Emergency Medicine|急诊医学|other-medical|Medical care for urgent illnesses and injuries.
Anaesthesiology|麻醉科|other-medical|The medical specialty concerned with anaesthesia, pain control, and perioperative care.
Radiology|放射科 / 影像诊断科|other-medical|The medical specialty using imaging to diagnose and sometimes treat disease.
Interventional Radiology|介入放射科|other-medical|A radiology specialty using imaging guidance for minimally invasive procedures.
Pathology|病理科|other-medical|The medical specialty that examines tissues, cells, and laboratory samples to diagnose disease.
Nuclear Medicine|核医学科|other-medical|The medical specialty using small amounts of radioactive material for diagnosis and treatment.
Dermatopathology|皮肤病理学|other-medical|A pathology subspecialty focused on diagnosing skin diseases.
Occupational Medicine|职业医学|other-medical|Medical care focused on health and safety at work.
Allergy and Immunology|过敏及免疫科|other-medical|The specialty concerned with allergic conditions and the immune system.
Clinical Genetics|临床遗传学|other-medical|Medical care using genetic information to diagnose and manage conditions.
Palliative Medicine|姑息治疗医学|other-medical|Medical care that improves quality of life for people with serious illness.
Sleep Medicine|睡眠医学|other-medical|The medical specialty concerned with sleep and sleep disorders.`.trim();

  const groupLabels={
    'internal-medicine':'Internal medicine',
    'surgical-specialties':'Surgical specialties',
    'ent-eye':'ENT and eye care',
    'obstetrics-gynaecology':'Obstetrics and gynaecology',
    paediatrics:'Paediatrics',
    'musculoskeletal-rehabilitation':'Musculoskeletal and rehabilitation',
    'mental-health':'Mental health',
    'other-medical':'Other medical specialties'
  };
  const alternatives={
    'Respiratory Medicine':['Pulmonology'],
    Otolaryngology:['ENT'],
    'Obstetrics and Gynaecology':['Obstetrics & Gynaecology','O&G'],
    'Child and Adolescent Psychiatry':['Child & Adolescent Psychiatry'],
    'Allergy and Immunology':['Allergy & Immunology'],
    'General Practice':['GP']
  };
  const slug=value=>value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
  const records=rows.split('\n').map((line,index)=>{
    const [canonical,zh,group,definition]=line.split('|');
    return {
      id:`medical-${slug(canonical)}`,
      canonical,
      alternatives:alternatives[canonical]||[],
      alphabeticGroup:canonical[0].toUpperCase(),
      category:'medicalSpecialties',
      specialtyGroup:group,
      specialtyGroupLabel:groupLabels[group],
      difficulty:'advanced',
      pronunciation:{ipa:'',uk:'',us:'',audioMode:'browser-speech'},
      syllables:null,
      senses:[{partOfSpeech:'noun',definition:{en:definition,zh},examples:[]}],
      grammar:{inflections:[],derivatives:[],patterns:[],countability:'not-reviewed',transitivity:'not-reviewed'},
      collocations:[],synonyms:[],antonyms:[],confusedWith:[],
      register:'technical',connotation:'neutral',tags:['medical','specialty',group],favourite:false,learningStatus:'new',
      source:{kind:'user-prompt-import',label:'Medical specialties supplied by the user'},
      generationStatus:'imported',validationStatus:'reviewed-definition',
      createdAt:importedAt,updatedAt:importedAt,order:data.records.length+index
    };
  });
  const existing=new Set(data.records.map(record=>record.canonical.toLowerCase()));
  data.records.push(...records.filter(record=>!existing.has(record.canonical.toLowerCase())));
})();
