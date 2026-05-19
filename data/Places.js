const PLACES = [
  {
    id: 0,
    title: 'วัดพระศรีรัตนมหาธาตุ',
    location: 'สุพรรณบุรี',
    description: 'เป็นวัดคู่บ้านคู่เมืองโบราณอายุกว่า 600 ปี',
    image: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/%E0%B8%A7%E0%B8%B1%E0%B8%94.jpg',
    video: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/Download.mp4',
    audio: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/sound2.mp3',
  },   // 
  {
    id: 1,
    title: 'เมืองโบราณอู่ทอง',
    location: 'สุพรรณบุรี',
    description: 'เป็นแหล่งอารยธรรมโบราณยุคทวารวดีที่สำคัญที่สุดแห่งหนึ่งของไทย สันนิษฐานว่าเป็นศูนย์กลางดินแดนสุวรรณภูมิและเมืองท่าค้าขายทางทะเลที่เจริญรุ่งเรืองมาตั้งแต่พุทธศตวรรษที่ ๒-๑๖',
    image: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/%E0%B8%A7%E0%B8%B1%E0%B8%942.jpg',
    video: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87.mp4',
    audio: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/ttsmaker-file-2026-5-19-7-30-28.mp3',
  },   // 
  {
    id: 2,
    title: 'อุทยานมังกรสวรรค์ สุพรรณบุรี',
    location: 'สุพรรณบุรี',
    description: 'อุทยานมังกรสวรรค์ หรือที่รู้จักกันในชื่อ พิพิธภัณฑ์ลูกหลานพันธุ์มังกร ตั้งอยู่ในอำเภอเมือง จังหวัดสุพรรณบุรี ก่อตั้งขึ้นเมื่อปี พ.ศ. 2539 โดยดำริของ นายบรรหาร ศิลปอาชา เพื่อเฉลิมฉลองความสัมพันธ์ทางการทูตไทย-จีน ครบ 20 ปี และนำเสนอประวัติศาสตร์อารยธรรมจีนยาวนานกว่า 5,000 ปี',
    image: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%A1%E0%B8%B1%E0%B8%87%E0%B8%81%E0%B8%A3.jpeg',
    video: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%A1%E0%B8%B1%E0%B8%87%E0%B8%81%E0%B8%A3.mp4',
    audio: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/ttsmaker-file-2026-5-19-7-34-0.mp3',
  }, 
  {
    id: 3,
    title: 'วัดป่าเลไลยก์วรวิหาร',
    location: 'สุพรรณบุรี',
    description: 'วัดป่าเลไลยก์วรวิหาร เป็นพระอารามหลวงชั้นตรีชนิดวรวิหาร ตั้งอยู่ฝั่งตะวันตกของแม่น้ำท่าจีน ตำบลรั้วใหญ่ อำเภอเมือง จังหวัดสุพรรณบุรี เป็นวัดคู่บ้านคู่เมืองที่มีอายุยาวนานกว่า 1,200 ปี โดดเด่นด้วยประวัติศาสตร์ที่เกี่ยวข้องกับศิลปะ วรรณคดี และบุคคลสำคัญระดับประเทศ',
    image: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%A7%E0%B8%B1%E0%B8%943.jpg',
    video: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9B%E0%B9%88%E0%B8%B2%20(online-video-cutter.com).mp4',
    audio: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/ttsmaker-file-2026-5-19-7-38-53.mp3',
  }, 
  {
    id: 4,
    title: 'ตลาดสามชุก',
    location: 'สุพรรณบุรี',
    description: 'ตลาดสามชุก หรือ "ตลาดร้อยปี" เป็นชุมชนและย่านการค้าเก่าแก่ริมแม่น้ำท่าจีนใน จ.สุพรรณบุรี สร้างขึ้นราวปี พ.ศ. 2466 โดยมี ขุนจำนงจีนารักษ์ (หุย แซ่เฮง) เป็นนายอากรคนแรก ในอดีตเคยเป็นศูนย์กลางการค้าข้าวที่สำคัญ แต่ซบเซาลงเมื่อมีการตัดถนน กระทั่งปี พ.ศ. 2543 ชุมชนได้ร่วมกันอนุรักษ์ไว้จนกลายเป็นแหล่งท่องเที่ยวเชิงวัฒนธรรมที่มีชีวิต',
    image: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%8A%E0%B8%B8%E0%B8%81.jpg',
    video: 'https://cdn.jsdelivr.net/gh/368345221035-st-beep/assets/%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%8A%E0%B8%B8%E0%B8%81.mp4',
    audio: 'https://cdn.jsdelivr.net/gh/368345221043-st-spec/assets/ttsmaker-file-2026-5-19-7-36-37.mp3',
  }, 
];

export default PLACES;
