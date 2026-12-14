// Maʼlumotlar qatlami: localStorage (demo). Real loyihada server API + MySQL bilan almashtiriladi.
const ROLE={admin:"Administrator",teacher:"Oʻqituvchi",student:"Talaba"};
// Savollar banki: [savol, [variantlar], toʻgʻri javob indeksi]. Yangi savollarni shu yerga qoʻshing.
const BANK={
"Ona tili":[["Qaysi soʻz sifat?",["tez","chiroyli","kitob","oʻqimoq"],1],["“Kitoblar” soʻzidagi -lar qoʻshimchasi nimani bildiradi?",["Kelishik","Koʻplik","Egalik","Tuslanish"],1],["Qaysi gap darak gap?",["Bu kim?","Bahor keldi.","Qani ketdik!","Nega kechikding?"],1],["“Oʻqituvchi” soʻzi nechta boʻgʻindan iborat?",["3","4","5","2"],1],["Navoiyning “Xamsa” asari nechta dostondan iborat?",["3","4","5","6"],2],["“Yaxshi” soʻzining antonimi qaysi?",["Ajoyib","Yomon","Katta","Chiroyli"],1]],
"Matematika":[["2x + 6 = 14 tenglamada x ni toping.",["3","4","5","8"],1],["Tomoni 5 sm boʻlgan kvadratning yuzi necha sm²?",["10","20","25","15"],2],["√144 nechaga teng?",["11","12","14","16"],1],["150 ning 20% i nechaga teng?",["20","25","30","35"],2],["Uchburchak ichki burchaklari yigʻindisi necha gradus?",["90","180","270","360"],1],["log₂8 nechaga teng?",["2","3","4","8"],1]],
"Oʻzbekiston tarixi":[["Oʻzbekiston mustaqilligi qachon eʻlon qilingan?",["1990-yil 20-iyun","1991-yil 31-avgust","1992-yil 8-dekabr","1991-yil 1-sentabr"],1],["Amir Temur qaysi yilda tugʻilgan?",["1336","1405","1370","1220"],0],["Mirzo Ulugʻbek rasadxonasi qaysi shaharda qurilgan?",["Buxoro","Samarqand","Xiva","Toshkent"],1],["Oʻzbekiston Konstitutsiyasi qachon qabul qilingan?",["1991-yil 31-avgust","1992-yil 8-dekabr","1993-yil 1-yanvar","1995-yil 5-mart"],1],["Buyuk Ipak yoʻli qaysi qitʼalarni bogʻlagan?",["Afrika va Amerika","Osiyo va Yevropa","Avstraliya va Antarktida","Amerika va Yevropa"],1],["“Algebra” atamasi kimning asari nomidan kelib chiqqan?",["Ibn Sino","Al-Xorazmiy","Beruniy","Farobiy"],1]],
"Fizika":[["SIda tezlik birligi qaysi?",["km/soat","m/s","m/s²","N"],1],["Kuch birligi qaysi?",["Joul","Nyuton","Vatt","Paskal"],1],["Erkin tushish tezlanishi taxminan qancha?",["9,8 m/s²","1,6 m/s²","98 m/s²","3,7 m/s²"],0],["Om qonuni formulasi qaysi?",["I = U/R","I = U·R","I = R/U","I = U+R"],0],["Yorugʻlikning vakuumdagi tezligi taxminan qancha?",["300 000 km/s","30 000 km/s","3 000 km/s","340 m/s"],0],["Bosim birligi qaysi?",["Paskal","Nyuton","Joul","Amper"],0]],
"Kimyo":[["Suvning kimyoviy formulasi qaysi?",["CO₂","H₂O","O₂","NaCl"],1],["Osh tuzining formulasi qaysi?",["NaCl","KCl","CaCO₃","H₂SO₄"],0],["Vodorodning tartib raqami nechta?",["1","2","6","8"],0],["Kislorodning kimyoviy belgisi qaysi?",["C","O","K","Ox"],1],["pH = 7 boʻlgan muhit qanday?",["Kislotali","Neytral","Ishqoriy","Tuzli"],1],["Havoda eng koʻp boʻladigan gaz qaysi?",["Kislorod","Azot","Argon","Karbonat angidrid"],1]],
"Biologiya":[["Fotosintez hujayraning qaysi qismida kechadi?",["Mitoxondriya","Xloroplast","Yadro","Ribosoma"],1],["Odamda xromosomalar soni nechta?",["23","44","46","48"],2],["Hujayraning “energiya stansiyasi” qaysi?",["Mitoxondriya","Lizosoma","Vakuola","Yadrocha"],0],["Qon aylanishining markaziy aʼzosi qaysi?",["Jigar","Yurak","Oʻpka","Buyrak"],1],["DNK nimani saqlaydi?",["Irsiy axborot","Energiya","Suv","Kislorod"],0],["Fotosintezda oʻsimlik qaysi gazni yutadi?",["Kislorod","Karbonat angidrid","Azot","Vodorod"],1]],
"Ingliz tili":[["She ___ to school every day.",["go","goes","going","gone"],1],["“Write” fe’lining oʻtgan zamon shakli qaysi?",["writed","wrote","written","writes"],1],["“Big” soʻzining antonimi qaysi?",["small","tall","wide","long"],0],["I ___ a book now.",["read","am reading","reads","have read"],1],["“Child” soʻzining koʻplik shakli qaysi?",["childs","children","childes","childrens"],1],["“Rahmat” ingliz tilida qanday aytiladi?",["Please","Thank you","Sorry","Hello"],1]]
};
const MAJ=["Ona tili","Matematika","Oʻzbekiston tarixi"];
const qs=(s,w,n)=>BANK[s].slice(0,n||99).map(x=>({q:x[0],o:x[1],a:x[2],s,w}));
// DTM formati: 3 majburiy fan (har biri 1,1 ball), 1-fan (3,1 ball), 2-fan (2,1 ball)
const dtm=(i,f1,f2)=>({id:"d"+i,owner:"u2",type:"dtm",title:`DTM blok-${i}: ${f1} + ${f2}`,min:40,pass:55,qs:[...MAJ.flatMap(s=>qs(s,1.1,3)),...qs(f1,3.1),...qs(f2,2.1)]});
const fan=s=>({id:"f"+s.length+s[0],owner:"u2",type:"fan",title:s+": fan testi",min:8,pass:60,qs:qs(s,1)});
const DB={
  key:"imtihon_db_v2",d:null,
  load(){const s=localStorage.getItem(this.key);this.d=s?JSON.parse(s):this.seed();this.save()},
  save(){localStorage.setItem(this.key,JSON.stringify(this.d))},
  id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)},
  seed(){return{
    users:[
      {id:"u1",name:"Administrator",login:"admin",pass:"admin123",role:"admin"},
      {id:"u2",name:"Oʻqituvchi Aliyev",login:"teacher",pass:"teacher123",role:"teacher"},
      {id:"u3",name:"Talaba Karimova",login:"student",pass:"student123",role:"student"}],
    tests:[dtm(1,"Fizika","Kimyo"),dtm(2,"Biologiya","Kimyo"),dtm(3,"Ingliz tili","Fizika"),...Object.keys(BANK).map(fan)],
    results:[]};}
};
