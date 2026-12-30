// 내용만 고치려면 이 파일과 papers.json(논문), elements.json(원소)만 수정하면 됩니다.
const PI={img:'img/pi.webp',name:'Haeseong Jang',kr:'장해성',role:'Associate Professor',dept:'Department of Advanced Materials Engineering, Chung-Ang University',mail:'hjang4765@cau.ac.kr',tel:'+82-31-670-4557',room:'#1239, Building 609, Anseong Campus',
 career:[['2026 – present','Associate Professor, Department of Advanced Materials Engineering, Chung-Ang University'],['2023 – 2026','Assistant Professor, Department of Advanced Materials Engineering, Chung-Ang University'],['2022 – 2023','Postdoctoral Research Assistant, Energy Storage & Distributed Resources (ESDR), Lawrence Berkeley National Laboratory (LBNL), CA, USA'],['2021 – 2022','Postdoctoral Research, Pohang Light Source II (PLS-II) Beamline Division, Pohang Accelerator Laboratory (PAL), Pohang, Korea'],['2019 – 2021','Assistant Research, Pohang Light Source II (PLS-II) Beamline Division, Pohang Accelerator Laboratory (PAL), Pohang, Korea']],
 edu:[['2021','Ph.D., School of Energy and Chemical Engineering, UNIST, Ulsan, Korea'],['2016','B.S., Energy Conversion & Storage (1st major), Material Science and Engineering (2nd major), UNIST, Ulsan, Korea']],
 exp:['Development of active materials for high-energy LIBs (LFP, LMFP, NCM, Li-rich)','Development of electrocatalysts (ORR, OER, HER, CO2RR, catholyte and anolyte reaction for VRFBs)','Re/Upcycling of spent LIBs and fuel cell','Investigation of various materials by using synchrotron based analysis','Design and optimization of energy storage systems']};
const AME='Advanced Materials Engineering',IEI='Department of Intelligent Energy and Industry';
const MEMBERS=[
 ['Ph.D. course',[['m10','김성관','Kim, Seong Kwan','2026.03 – present',AME,'Advanced materials for zinc-ion battery','seongkwan0702@gmail.com']]],
 ['M.S. course',[['m12','김혜은','Kim, Hye Eun','2023.03 – present',AME,'Water splitting','kimhyeeun0208@gmail.com'],['m15','유자의','Liu, Ziyi','2025.03 – present',IEI,'Electrolysis of seawater for hydrogen production','liuziyi1@cau.ac.kr'],['m9','김도연','Kim, Do Yeon','2025.09 – present',IEI,'Advanced materials for zinc-ion battery','rlaehdus0111@naver.com'],['m13','오연수','Oh, Yeon Su','2025.09 – present',AME,'Advanced materials for sodium-ion battery','dhdustn159@naver.com'],['m11','김성윤','Kim, Seong Yoon','2026.03 – present',IEI,'Water splitting','kssy2806@gmail.com']]],
 ['Undergraduate researchers',[['m14','유우현','Ryu, Woo Hyeon','2025.07 – present',AME,'Recycling of spent batteries','jennifercdcc0716@naver.com'],['m16','조현준','Cho, Hyeon Joon','2026.08 – present',AME,'Recycling of spent batteries','jasonlove01@naver.com']]],
 ['Alumni',[['m10','김성관','Kim, Seong Kwan','M.S., 2024.03 – 2026.02',AME,'Now: Ph.D. course, Chung-Ang University',''],['m8','김혜인','Kim, Hye In','M.S., from 2024.09','Department of Smart Cities','Design of advanced materials for Li metal anode. Now: 유엔에스에너지','']]]];
const RESEARCH=[ // 순서 = 첫 화면에서 자동으로 넘어가는 순서
 {id:'lithium-metal',n:'Lithium-Metal Batteries',s:'Artificial interfaces and 3D hosts that keep lithium metal plating evenly.',img:'r_li',re:/lithium metal|lithium plating/i,st:[['Interfacial engineering',['Artificial SEI layer design','Li-ion flux homogenization and dendrite suppression']],['3D host, composite anode',['Lithiophilic 3D porous substrates','Volume expansion accommodation']],['Practical full-cell integration',['High-loading cathode optimization','Anode-free system realization']]]},
 {id:'zinc-ion',n:'Aqueous Zinc-Ion Batteries',s:'MnO2 cathodes, zinc anodes and electrode-free cells in water-based electrolytes.',img:'r_zn',re:/zinc.ion/i,st:[['Cathode',['Interface and defect engineering','Doping and coating']],['Anode',['Anode surface modification','Zinc metal surface modification']],['Electrode-free',['Lewis acid and base','Suppression of HER and OER','Regulation of plating and stripping']]]},
 {id:'seawater-electrolysis',n:'Seawater Electrolysis',s:'Catalyst interfaces that draw in OH− and keep Cl− away, for hydrogen from seawater.',img:'r_sea',re:/seawater|chlor/i,st:[['Interfacial OH− regulation',['Lewis acid site introduction','Oxophilicity-driven OH− affinity','Lattice oxygen mechanism activation']],['Interfacial engineering',['Zwitterionic surface modification','Selective OH− transport and Cl− repulsion']],['Passivation layer',['Anion-based protective layer formation','Electrostatic Cl− repulsion','Anti-corrosion and long-term durability']]]},
 {id:'recycling',n:'Recycling & Upcycling',s:'Spent battery cathodes turned back into cathodes, lithium salts and catalysts.',img:'r_rec',re:/spent|recycl/i,st:[['Upstream',['Impurity removal (P and F source extraction)']],['Recycling',['Direct carbothermic reduction of spent cathodes','Polymer pyrolysis-assisted reduction']],['Upcycling',['Re-synthesis and direct regeneration of spent cathodes','High-value transformation into energy catalysts']]]},
 {id:'synchrotron',n:'Synchrotron Analysis',s:'X-ray absorption (XANES and EXAFS) reveals the oxidation state and local structure of a chosen element while a battery or catalyst works.',img:'n23',cap:'Time-resolved Ru and Ni K-edge data from the Li-rich cathode study, Sci. Adv. 2025 (press figure)',re:/metal-to-metal|storage mechanism of alkali|residual li|real-time|local structure/i,st:[['XAS',['XANES: oxidation state of one chosen element','EXAFS: bond lengths and coordination around it']],['XRD',['Crystal structure and phase changes','Lattice expansion and contraction']],['XPS and Raman',['Surface composition and bonding','Interphase and intermediate species']]]}];
// 첫 화면 공지(띠 + 팝업). 항목을 지우면 화면에서도 사라집니다. until을 'YYYY-MM-DD'로 적으면 그 날짜 이후 자동으로 숨깁니다.
const NOTICES=[
 {tag:'포닥 모집',t:'박사후연구원',d:'배터리·전기촉매·재활용 분야, 계산화학 가능자 우대',until:'',more:[
  ['분야','차세대 배터리, 전기촉매(수전해·해수전해), 폐전지 재활용, 방사광 분석'],
  ['우대','계산화학(DFT, MD 등) 가능자, 한국어로 연구·행정 소통이 가능한 분'],
  ['근무지','중앙대학교 안성캠퍼스 609관'],
  ['제출 서류','이력서, 연구업적목록(저자 순위 포함), 연구실적 요약 및 향후 연구계획서(1~2쪽)'],
  ['급여','월 400만 원, 연구비 연 1,000만 원 별도'],
  ['접수','메일로 상시 접수. 계약 기간은 문의해 주세요.']]},
 {tag:'상시 모집',t:'대학원생 (석사·박사과정)',d:'차세대 에너지 소재 연구에 관심 있는 학생',until:''},
 {tag:'상시 모집',t:'학부연구생',d:'연구실 생활과 실험을 미리 경험해 볼 수 있습니다.',until:''}];
const POPUP={on:true,title:'AECM 연구실에서 함께할 연구원과 학생을 찾습니다',body:'관심 있는 분은 언제든 장해성 교수에게 메일로 문의해 주세요.'};
// [과제명, 시작, 종료, 사업, 부처·기관, 주관·참여, 관련 연구분야, 책임 여부]
const PROJECTS=[
 ['수계 전기화학 시스템의 계면 이온 간섭 제어를 위한 음이온/양이온 선택형 모듈형 계면 플랫폼 개발','2026-09','2029-12','개인기초연구사업','과학기술정보통신부, 한국연구재단','연구책임자 장해성','seawater-electrolysis',1],
 ['5분 초급속충전 가능한 800 Wh/L급 고안전 리튬이온배터리 셀 기술 개발','2026-04','2029-12','급속충전용 내구형 고안전 이차전지 소재 및 셀 개발','산업통상부, 한국산업기술기획평가원','중앙대 책임 장해성','',1],
 ['회전확산 전해질 및 계면안정 전극 통합형 극한온도 구동 리튬이온전지 개발','2025-07','2026-12','나노소재기술개발사업','과학기술정보통신부','중앙대 책임 장해성','lithium-metal',1],
 ['고수소차단성 고내구성 열가소성 복합소재 개발','2024-07','2027-12','소재부품기술개발사업','산업통상부, 한국산업기술기획평가원','중앙대 책임 장해성','',1],
 ['중앙대학교 대학기초연구소지원사업 (G-LAMP)','2026-08','2030-12','이공학학술연구기반구축','교육부, 한국연구재단','사업단장 고중혁, 공동 참여','',0],
 ['55% 이상 고함량 다공성 실리콘계 음극재 혁신 제조 공정','2025-01','2027-12','소재부품기술개발사업','산업통상부, 한국산업기술기획평가원','중앙대 책임 박승근, 참여','',0],
 ['LOHC 전기화학적 수소화를 위한 요소기술 개발','2026-08','2027-12','위탁연구사업','과학기술정보통신부, 한국과학기술연구원','중앙대 책임 안상현, 참여','',0],
 ['재생에너지 직접저장을 위한 전기화학적 LOHC 수소저장 반응기 기술 개발','2026-08','2027-12','위탁연구사업','과학기술정보통신부, 한국과학기술연구원','중앙대 책임 안상현, 참여','',0]];
const PAST_PROJECTS=[
 ['반도체 세정공정의 수소수 제조장치용 Compact 폼 팩터가 적용된 고용량, 고정밀 수소발생장치 개발','2024','창업성장기술개발사업, 중소벤처기업부','중앙대 책임 장해성'],
 ['전기화학적 촉매 거동 분석에 기반한 폐 리튬이온전지 소재의 업사이클링','2023','개인기초연구사업, 과학기술정보통신부','연구책임자 장해성']];
// Google Scholar에서 직접 옮긴 값입니다. 갱신할 때 아래 숫자만 바꾸면 됩니다.
const SCHOLAR={date:'2026.12.30',url:'https://scholar.google.com/citations?user=g8A8bl4AAAAJ&hl=en',all:[9081,50,112],recent:[8300,49,111],years:{2018:48,2019:247,2020:444,2021:448,2022:753,2023:1094,2024:1516,2025:1872,2026:2496},top:[759,360,336,296,288,282,276,255,254,250,197,194,171,162,151,150,139,137,135,128,125,121,119,118,117,116,108,106,102,101,101,99,92,90,89,88,78,75,72,71,68,68,64,64,63,63,60,58,57,51,49,47,45,45,45,44,42,40,39,37,37,36,35,35,34,32,32,31,31,31,29,28,26,25,24,22,21,21,21,20]};
const cau='https://news.cau.ac.kr/cms/FR_CON/BoardView.do?MENU_ID=10&CONTENTS_NO=&SITE_NO=5&BOARD_SEQ=1&BOARD_CATEGORY_NO=&';
// [id, 날짜, 제목, 짧은 제목, 이미지, 링크]
const NEWS=[
 ['deans-award','2026.12.03 – 04','학장상 (유우현 학생)','학장상 (유우현 학생)','n29'],
 ['defense-ziyi-hyeeun','2026.11.26','Ziyi Liu, 김혜은 학생 디펜스','Ziyi Liu, 김혜은 학생 디펜스','n30'],
 ['moseulpo','2026.11.19','모슬포 방어 축제','모슬포 방어 축제','n27'],
 ['kecs-fall-2026','2026.11.18','전기화학회 추계학술발표회','전기화학회 추계학술발표회','n31'],
 ['faculty-award','2026','2025년 공과대학 우수교원 표창장 수여','2025년 공과대학 우수교원 표창장 수여','n32',cau+'P_TAB_NO=&TAB_NO=&BBS_SEQ=9787'],
 ['best-paper-hyeeun','2026','논문 최우수상 (김혜은 학생)','논문 최우수상 (김혜은 학생)','n28'],
 ['summer-mt','2026','AECM 여름 MT','AECM 여름 MT','n33'],
 ['poster-award-2026','2026','우수 포스터상 (김성관 학생)','우수 포스터상 (김성관 학생)','n34'],
 ['kobs-spring-2026','2026.06.04','전지학회 춘계학술대회','전지학회 춘계학술대회','n8'],
 ['defense-hyein','2026.05.19','김혜인 학생 디펜스','김혜인 학생 디펜스','n35'],
 ['teachers-day','2026.05.15','스승의 날','스승의 날','n36'],
 ['press-lco-recycling','2026','Efficient Recycling of Spent LiCoO2 Cathodes Via Confined Pore-Assisted Simplified Direct Carbothermic Reduction Without External Reducing Agents','폐 LiCoO2 재활용 연구 보도','n37','https://www.msn.com/ko-kr/money/topstories/%EB%B2%84%EB%A0%A4%EC%A7%84-%EB%B0%B0%ED%84%B0%EB%A6%AC%EC%9D%98-%EA%B7%80%ED%99%98-%EA%B5%AD%EB%A6%BD%EB%B6%80%EA%B2%BD%EB%8C%80-%EC%A4%91%EC%95%99%EB%8C%80-%ED%9A%8C%EC%88%98%EC%9C%A8-99-%EA%B8%B0%EC%88%A0-%EA%B0%9C%EB%B0%9C/ar-AA20Jm4k'],
 ['graduation-2026','2026.02.13','졸업식 · 김성관 학생의 석사 졸업을 축하합니다','졸업식 · 김성관 학생의 석사 졸업을 축하합니다','n38'],
 ['shin-fund','2025','2025학년도 신현국 연구·장학기금 수여식, 장해성 교수님 연구지원 대상자 선정','2025학년도 신현국 연구·장학기금 수여식, 장해성 교수님 연구지원 대상자 선정','n39',cau+'BBS_SEQ=9203'],
 ['kecs-fall-2025','2025.11.20','전기화학회 추계학술발표회','전기화학회 추계학술발표회','n40'],
 ['oral-award-hyein','2025','우수 구두 발표상 수상 (김혜인 학생)','우수 구두 발표상 수상 (김혜인 학생)','n15'],
 ['kiche-fall-2025','2025.10.15','화학공학회 추계학술대회','화학공학회 추계학술대회','n16'],
 ['talk-seongkwan','2025','화학공학회 추계학술대회 구두 발표 (김성관)','화학공학회 추계학술대회 구두 발표 (김성관)','n17'],
 ['talk-hyein','2025','화학공학회 추계학술대회 구두 발표 (김혜인)','화학공학회 추계학술대회 구두 발표 (김혜인)','n18'],
 ['poster-hyeeun','2025','화학공학회 추계학술대회 포스터 발표 (김혜은)','화학공학회 추계학술대회 포스터 발표 (김혜은)','n19'],
 ['poster-doyeon','2025','화학공학회 추계학술대회 포스터 발표 (김도연)','화학공학회 추계학술대회 포스터 발표 (김도연)','n20'],
 ['poster-award-2025','2025','우수 포스터 발표상 수상 (김성관 학생)','우수 포스터 발표상 수상 (김성관 학생)','n21'],
 ['kiche-spring-2025','2025.04.23','화학공학회 춘계학술대회','화학공학회 춘계학술대회','n22'],
 ['press-science-advances','2025','Metal-to-metal charge transfer for stabilizing high-voltage redox in lithium-rich layered oxide cathodes','Science Advances 연구 보도','n23','https://n.news.naver.com/article/079/0004003139'],
 ['press-ti-nb-oxide','2025','Compositional study of Ti–Nb oxide (TiNb2O7, Ti2Nb10O29, Ti2Nb14O39, and TiNb24O62) anodes for high power Li ion batteries','Ti–Nb 산화물 음극 연구 보도','n24','https://www.veritas-a.com/news/articleView.html?idxno=546031'],
 ['kiche-fall-2024','2024.10.18','화학공학회 추계학술대회','화학공학회 추계학술대회','n25'],
 ['workshop-2024','2024.08.16','여름 워크샵','여름 워크샵','n26']];
const RECENT=[
 // 교신 논문. 앞쪽은 IF가 높은 저널, 저널군 안에서는 최신순. cr = 그림 출처
 {t:/^Boron-Doped Carbon/,img:'q0',cr:'Wiley-VCH',doi:'10.1002/adfm.78161',s:'A boron-doped carbon shell keeps nickel free of sulfur poisoning during low-energy hydrogen production.'},
 {t:/^Interfacial water enrichment/,img:'q1',cr:'Elsevier',doi:'10.1016/j.apcatb.2026.127423',s:'Vanadium in Ni5P4 gathers water at the interface, speeding hydrogen evolution and hydrazine oxidation.'},
 {t:/^Room-temperature CoxB/,img:'p0',cr:'Elsevier',doi:'10.1016/j.cej.2026.180257',s:'A CoxB/CoyO heterostructure coating for MnO2 cathodes, made at room temperature.'},
 {t:/^Breaking Linear/,img:'q3',cr:'The Royal Society of Chemistry',doi:'10.1039/d5ee05273d',s:'Sulfate groups anchored on RuO2 open a faster path for oxygen evolution in acid.'},
 {t:/^Phosphate Anion/,img:'q6',cr:'Wiley-VCH',doi:'10.1002/adfm.202531507',s:'Phosphate on a Ru-Ni phosphide supplies protons for hydrogen evolution in alkaline media.'},
 {t:/^Lattice-Confined Ru/,img:'q4',cr:'Wiley-VCH',doi:'10.1002/aenm.202504762',s:'Ru clusters held in the SnO2 lattice drive hydrogen evolution and hydrazine oxidation.'},
 {t:/^Carbon-Oxyanion/,img:'q5',cr:'Wiley-VCH',doi:'10.1002/adfm.202519865',s:'Carbon oxyanions on NiOOH steer direct urea oxidation at industrial current densities.'},
 {t:/^g-C3N4-Mediated/,img:'q7',cr:'Wiley-VCH',doi:'10.1002/adfm.202517551',s:'Crystalline and amorphous Ru on N-doped carbon resists chloride during alkaline hydrogen evolution.'},
 {t:/^Efficient Recycling of Spent LiCoO2/,img:'q9',cr:'the authors, published by Wiley',doi:'10.1002/eem2.70037',s:'Pores confined in the spent electrode allow carbothermic reduction without an external reducing agent.'},
 {t:/^Chloride-Induced Active/,img:'q10',cr:'American Chemical Society',doi:'10.1021/acssuschemeng.6c06834',s:'Chloride shifts the active site and the mechanism of oxygen evolution in acidic seawater.'},
 {t:/^Active site concentration/,img:'q8',cr:'Science China Press',doi:'10.1007/s40843-025-4034-3',s:'The density of copper sites sets the product of CO2 electroreduction.'},
 {t:/^High-Entropy Single-Atom/,img:'q11',cr:'the Partner Organisations',doi:'10.1039/d5qi02434j',s:'Five metals share one carbon host as single atoms for bifunctional oxygen catalysis.'}];
const FACILITIES=[['Electrochemical testing',[['Battery test system','f0'],['RRDE','f13'],['EIS system','f20'],['Chamber (상온)','f21'],['Chamber (고온)','f22']]],
 ['Characterization',[['FE-SEM','f4'],['XRD','f5'],['DSC','f6'],['FT-IR','f7'],['GC','f8'],['BET','f9'],['TGA','f10'],['UV-Vis','f11']]],
 ['Synthesis and electrode making',[['Glove box','f1'],['High pressure reactor','f2'],['Tube furnace','f3'],['Box furnace','f14'],['Vacuum oven','f15'],['Coater','f12'],['Roll press',''],['Thinky mixer','f17'],['Ball mill','f18'],['시약장','f19']]]];
const JOIN='We are always seeking highly motivated undergraduate and graduate students in next-generation energy materials including alkali-ion batteries, re/upcycling of spent batteries, water splitting, and so on.';
const ADDR=['4726, Seodong-daero, Daedeok-myeon, Anseong-si, 17546, Republic of Korea','경기도 안성시 대덕면 서동대로 4726 (우편번호 17546)','중앙대학교 안성캠퍼스 609관 1239호'];
// Members Only 창의 [이름, 구글시트 주소]. 줄을 더하거나 지우면 됩니다. 열람 권한은 구글시트 공유 설정에서 정합니다.
const MEMBER_LINKS=[
 ['김성관','https://docs.google.com/spreadsheets/d/1fxfAeAJWqOOE5sy_LKJUP5LVVZKgtuvW-7P_ogtCBBM/edit'],
 ['김혜은','https://docs.google.com/spreadsheets/d/1f2g8QRSSsl1Yq4-RKQHzRkzQ9C-nGrLi09OCs6FviIs/edit'],
 ['김도연','https://docs.google.com/spreadsheets/d/1wCfRgM1cPk0autngCA7umZbzry4eWK3sTZW_OoqH298/edit'],
 ['김성윤','https://docs.google.com/spreadsheets/d/1OX6WfbLao3KNmSRfaqzckBHn1a9DOWp3z5etEFlxV18/edit'],
 ['유우현','https://docs.google.com/spreadsheets/d/1419eqMkjMioKURvSNT0vULKy4SzBgs-WM-qTgEPEaSg/edit'],
 ['조현준','https://docs.google.com/spreadsheets/d/17nBb4-GM-Pl_bzYsSQi3nVfHIUuBD79EKoo_najZiyk/edit'],
 ['관리자','https://docs.google.com/spreadsheets/d/16LHU-4zYmubqaCApCHfcE5wx3nWEgD0nY0UDu_Utzls/edit']];
