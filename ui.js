const CH=[];
const UI={
title:{th:'หนังสือความรู้เรื่องกล้ามเนื้อ อาหาร และอายุยืน',en:'The book of muscle, food and long life'},
intro:{th:'อ่านจากศูนย์ก็เข้าใจ ฝึกให้ได้ผล วางแผนอาหารเป็น และรู้ว่าอะไรช่วยให้สุขภาพดีขึ้นจริง ทุกบทอ้างอิงงานวิจัยและบอกข้อจำกัดไว้ด้วย',en:'Start from zero. Learn to train well, plan your food, and know what really improves health. Every chapter cites research and states its limits.'},
start:{th:'เริ่มอ่านบทที่ 1',en:'Start with chapter 1'},
ch:{th:'บทที่',en:'Chapter'},map:{th:'แผนที่บทนี้',en:'Map of this chapter'},read:{th:'อ่านบทนี้',en:'Read this chapter'},pause:{th:'หยุดภาพ',en:'Pause motion'},play:{th:'เล่นภาพ',en:'Play motion'},words:{th:'คำ',en:'words'},papers:{th:'เรื่อง',en:'papers'},
part_start:{th:'เริ่มต้นและวางแผน',en:'Start and plan'},part_move:{th:'กล้ามเนื้อและการฝึก',en:'Muscle and training'},part_eat:{th:'โภชนาการ',en:'Nutrition'},part_long:{th:'อายุยืน',en:'Longevity'},back:{th:'ก่อนหน้า',en:'Previous'},fwd:{th:'ถัดไป',en:'Next'},
home:{th:'สารบัญ',en:'Contents'},toc:{th:'สารบัญ',en:'Table of contents'},
how:{th:'แตะคำไหนก็ได้เพื่อดูภาษาอังกฤษ แล้วแตะอีกครั้งเพื่อกลับเป็นไทย ถ้าคำนั้นอยู่บนปุ่มหรือลิงก์ ให้กดค้างไว้ คำที่มีแถบสีคือคำสำคัญ อ่านต่อด้วยปุ่มถัดไปด้านล่าง หรือลูกศร ← → บนคีย์บอร์ด',en:'Tap any word to see it in Thai, and tap it again to go back. If the word is on a button or a link, press and hold it. Words on a color bar are key terms. To read on, press Next at the bottom, or the ← → keys on a keyboard.'},
lim:{th:'ข้อจำกัด:',en:'Limits:'},alt:{th:'ดูย่อหน้านี้เป็นภาษาอังกฤษ',en:'Show this paragraph in Thai'},hide:{th:'ซ่อนคำแปล',en:'Hide translation'},
src:{th:'งานวิจัย',en:'Papers'},prev:{th:'บทก่อน',en:'Previous'},next:{th:'บทต่อไป',en:'Next'},
glo:{th:'คลังคำศัพท์',en:'Glossary'},gloi:{th:'คำเทคนิคที่ใช้ในหนังสือ พร้อมความหมายสั้น ๆ',en:'The technical words in this book, in short plain meanings.'},find:{th:'ค้นหาคำศัพท์',en:'Find a word'},
refs:{th:'งานวิจัยที่อ้างอิง',en:'Papers cited'},
refi:{th:'ใต้แต่ละเรื่องบอกตรง ๆ ว่าอ่านถึงระดับไหน: อ่านฉบับเต็มตั้งแต่ต้นจนจบ อ่านเฉพาะบทคัดย่อ หรือยังเปิดอ่านไม่ได้ จาก 142 เรื่อง อ่านฉบับเต็มจนจบแล้ว 119 เรื่อง',en:'Each entry says honestly how far it was read: the full text from start to end, abstract only, or not opened. Of 142 papers, 119 were read in full.'},
FULL:{th:'อ่านฉบับเต็มตั้งแต่ต้นจนจบ ไม่รวมไฟล์เสริม',en:'Full text read from start to end, without the extra files.'},
ABS:{th:'อ่านเฉพาะบทคัดย่อ ยังเปิดฉบับเต็มไม่ได้',en:'Abstract read only. The full text could not be opened.'},
NONE:{th:'ยังไม่ได้ตรวจ: เปิดอ่านเรื่องนี้ไม่ได้ ให้ถือว่าข้อความที่อ้างเป็นความรู้พื้นฐานที่ยังไม่ยืนยันกับต้นฉบับ',en:'Unchecked: this paper could not be opened. Treat what cites it as basic textbook knowledge not yet confirmed against the source.'},
disc:{th:'หนังสือนี้ให้ความรู้ ไม่ใช่คำแนะนำทางการแพทย์ ถ้ามีโรคประจำตัว ตั้งครรภ์ กินยาประจำ หรือเจ็บหน้าอก หน้ามืด หรือหอบผิดปกติขณะออกแรง ให้พบแพทย์ก่อน เนื้อหาเขียนโดย AI จากงานวิจัยที่อ้างไว้ จึงควรเปิดต้นฉบับตรวจซ้ำก่อนใช้ตัดสินใจเรื่องสำคัญ',en:'This book is for learning and is not medical advice. See a doctor first if you have a health condition, are pregnant, take regular medicine, or get chest pain, faintness or unusual breathlessness with effort. An AI wrote it from the papers cited, so check the source before any important decision.'}
};
const S=(id,te,tt,en,th,le,lt,refs,table)=>({id,t:{en:te,th:tt},en,th,lim:{en:le,th:lt},refs,table});
const C=(id,te,tt,ie,it,subs)=>CH.push({id,t:{en:te,th:tt},intro:{en:ie,th:it},subs});
