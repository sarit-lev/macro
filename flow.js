/* Macro: logging food that is not in the database.
   One sheet, several screens. A package takes two numbers off its label, and a dish without a label
   becomes a list of ingredients, from an AI estimate or filled in by hand.
   F is the dish or package being filled. It is plain data, so closing the sheet keeps it as a draft. */
'use strict';

/* ---------------- strings ---------------- */
Object.assign(T.he, {
  p_g:'{n} גרם חלבון', k_cal:'{n} קל׳', big_g:'{n} גרם', big_k:'{n} קלוריות', about:'בערך',
  one_g:'{n} גרם', many_g:'{n} גרם', one_ml:'{n} מ״ל', many_ml:'{n} מ״ל', one_cup:'{n} כוס', many_cup:'{n} כוסות',
  one_tbsp:'{n} כף', many_tbsp:'{n} כפות', one_tsp:'{n} כפית', many_tsp:'{n} כפיות',
  em_g:'גרם', em_ml:'מ״ל', em_cup:'כוסות', em_tbsp:'כפות', em_tsp:'כפיות', em_unit:'יחידות',
  part_quarter:'רבע', part_half:'חצי', part_three:'¾', part_all:'הכול', serving_dish:'מנה', serving_unit:'1 יחידה',
  back:'חזרה', next:'להמשיך', update:'לעדכן', add:'להוסיף', pick:'לבחור', amount:'כמות', redo:'להחזיר', undone:'הפעולה בוטלה',
  not_saved:'לא נשמר. אפשר לנסות שוב', remove_x:'הסרת {x}', change_aria:'{x}, {p}. שינוי', change_amount_aria:'{x}, {p}. שינוי כמות',
  change_part_aria:'{x}, {p}. שינוי החלק', log_dish_aria:'לרשום {x}, {p}', added_part:'נוסף: {p}',
  not_in_db:'״{q}״ עוד לא במאגר.', what_have:'מה יש מולך?', way_label:'אריזה עם תווית', way_label_s:'להעתיק שני מספרים',
  way_dish:'מנה בלי תווית', way_dish_s:'לצלם או לתאר', other_dish:'זו מנה אחרת? לצלם או לתאר', what_ate:'מה אכלת',
  lab_head:'סימון תזונתי', lab_kcal:'אנרגיה (קלוריות)', lab_protein:'חלבונים (גרם)', lab_aria:'בטבלה שעל האריזה: שורת הקלוריות ושורת החלבונים',
  basis_aria:'הערכים בתווית הם', basis_g:'ל-100 גרם', basis_ml:'ל-100 מ״ל', basis_unit:'ליחידה', f_kcal:'קלוריות', f_protein:'חלבון, בגרמים',
  lab_swap:'החלבון לבדו שווה יותר קלוריות ממה שכתוב. אולי המספרים התחלפו?',
  lab_kj_g:'ב-100 גרם אין יותר מ-900 קלוריות. אולי זה המספר בקילוג׳ול, או ליחידה.',
  lab_kj_ml:'ב-100 מ״ל אין יותר מ-900 קלוריות. אולי זה המספר בקילוג׳ול, או ליחידה.',
  lab_p_g:'ב-100 גרם אין יותר מ-100 גרם חלבון. אולי זה המספר ליחידה.', lab_p_ml:'ב-100 מ״ל אין יותר מ-100 גרם חלבון. אולי זה המספר ליחידה.',
  how_much:'כמה אכלת?', how_much_ml:'כמה שתית?', how_aria:'איך מודדים', how_part:'חלק מהאריזה', how_part_ml:'חלק מהבקבוק', how_amount_g:'גרמים', how_amount_ml:'מ״ל', how_units:'יחידות',
  pack_g:'כמה גרם כתוב על האריזה', pack_ml:'כמה מ״ל כתוב על הבקבוק', part_of_g:'כמה ממנה אכלת', part_of_ml:'כמה ממנו שתית',
  ate_g:'כמה גרם אכלת', ate_ml:'כמה מ״ל שתית', ate_units:'כמה אכלת', in_pack:'כמה יש באריזה', num_empty:'כאן יופיעו החלבון והקלוריות',
  over_pack:'על האריזה כתוב {n}. אולי היו שתי אריזות?', to_today:'להיום', to_yesterday:'לאתמול', to_date:'ל-{d}', log_to:'לרשום {d}',
  added_saved:'נוסף ונשמר במאגר', updated:'עודכן',
  need_name:'חסר שם, כדי למצוא את זה בפעם הבאה.', dish_title:'מנה בלי תווית', shoot:'לצלם את המנה', shoot_s:'כל הצלחת, לפני הביס הראשון', gallery:'לבחור תמונה מהגלריה', or_write:'או לכתוב מה אכלת',
  write_ph:'למשל: פאד תאי עוף', get_est:'לקבל הערכה מ-AI', fill_self:'למלא מרכיבים לבד', your_photo:'הצילום שלך', replace:'להחליף',
  what_ate_opt:'מה אכלת (רשות)', hidden_q:'מה לא מופיע בצילום? (רשות)', hidden_help:'הכי עוזר: כמה עוף, בשר או טופו היה, ואם המנה הייתה שמנונית.',
  privacy:'הצילום נשלח לניתוח בשירות AI חיצוני, ולא נשמר אצלנו.', details:'פרטים', first_hint:'זו הערכה, ואפשר לתקן אותה לפני הרישום', last_one:'נשארה הערכה אחת להיום',
  priv_title:'לאן הצילום נשלח', priv_1:'הצילום המוקטן ומה שכתבת נשלחים מהטלפון ישר ל-Gemini API של Google. בתיקון במילים נשלחת גם רשימת המרכיבים, עם הכמויות ומה שהוסר ממנה. היומן, היעדים והמיקום שבו צולמה התמונה לא נשלחים.',
  priv_2:'עם מפתח של פרויקט שמוגדר בו חיוב, Google לא משתמשת בתוכן לשיפור המוצרים שלה. היא שומרת אותו לזמן מוגבל, לאיתור שימוש אסור ולדרישות חוק.',
  priv_3:'עם מפתח חינמי, בלי חיוב, Google משתמשת בתוכן לשיפור המוצרים שלה, ובודקים אנושיים עשויים לראות אותו. עדיף לא לצלם אנשים או פרטים אישיים.',
  priv_link:'התנאים של Google', bad_photo:'התמונה לא נפתחה. אפשר לנסות תמונה אחרת',
  waiting:'ה-AI מעריך את המרכיבים', wait_long:'זה לוקח יותר מהרגיל', stop:'לעצור',
  cap_ai:'הערכה של AI, לכל מה שבצילום', cap_ai_fixed:'הערכה של AI עם תיקון שלך, לכל מה שבצילום', cap_ai_words:'הערכה של AI אחרי מה שכתבת, לכל מה שבצילום',
  cap_ai_n:'הערכה של AI, לכל המנה', cap_ai_fixed_n:'הערכה של AI עם תיקון שלך, לכל המנה', cap_ai_words_n:'הערכה של AI אחרי מה שכתבת, לכל המנה',
  cap_list:'ממרכיבים שבחרת', cap_mine:'המספר שלך, לכל המנה', sum_aria:'{p}, {k}. להקליד מספר אחר', prev_est:'לחזור להערכה הקודמת', amounts_ok:'הכמויות נראות נכון?',
  src_wrote:'כתבת ״{q}״', src_wrote_guess:'כתבת ״{q}״. הכמות <strong>הנחה</strong>', src_guess:'<strong>הנחה</strong>', src_unseen:'<strong>הנחה</strong>, לא מופיע בצילום',
  src_photo:'בצילום', src_fixed:'<strong>תיקנת</strong>.', src_back:'לחזור ל-{a}', src_like:'במקום {x}',
  add_item:'להוסיף מרכיב', fix_words:'לתקן במילים', save_db:'לשמור במאגר לפעמים הבאות', save_ai:'המנה השלמה, אחרי התיקונים', save_list:'המנה השלמה, עם המרכיבים', save_later:'כשיהיו לה מספרים',
  part_photo:'כמה ממה שבצילום אכלת', part_dish:'כמה מהמנה אכלת', now_empty:'כאן יופיעו החלבון והקלוריות {d}', now_line:'{d}:', del_dish:'למחוק את המנה מהמאגר',
  how_was:'כמה היה', ai_guess:'ה-AI הניח {a}', whole:'המנה כולה', not_in_dish:'לא היה {x} במנה', out_list:'להסיר מהרשימה', taken_out:'הוסר: {x}',
  words_q:'מה לא נכון?', words_help:'כמויות שתיקנת יישארו. זו הערכה נוספת מתוך ההערכות של היום.', words_go:'לקבל הערכה מתוקנת',
  mine_title:'המספר שלך', mine_help:'לכל המנה, למשל מהתפריט. אחרי העדכון הרשימה כבר לא תשנה את הסכום.', mine_drop:'לחזור לסכום של הרשימה',
  name_title:'שם המנה', name_none:'מנה בלי שם', search_db:'חיפוש במאגר', per_100_g:'{p} ל-100 גרם', per_100_ml:'{p} ל-100 מ״ל', per_cup:'{p} לכוס', per_tbsp:'{p} לכף', per_tsp:'{p} לכפית', per_unit:'{p} לאחת',
  was_oil:'היה שמן?', was_sauce:'היה רוטב?', which_oil:'איזה שמן?', which_sauce:'איזה רוטב?', yes:'כן', no:'לא', ingredient:'מרכיב', not_in:'לא במאגר.', closest:'למה זה הכי דומה?', kind_aria:'סוג',
  like_carb:'פחמימה', like_protein:'חלבון', like_veg:'ירק', like_fat:'שומן',
  st_offline:'אין חיבור לרשת', st_offline_s:'הצילום נשאר בטלפון עד שההערכה תגיע.', st_offline_n:'המילים נשארות בטלפון עד שההערכה תגיע.',
  st_slow:'זה לוקח יותר מדי זמן', st_slow_s:'ההערכה אולי עוד תגיע. אפשר לרשום בלי לחכות לה.',
  st_busy:'שירות ההערכות עמוס', st_busy2:'עדיין עמוס', st_busy_s:'זה לא קשור למה ששלחת. הצילום נשאר בטלפון.', st_busy_n:'זה לא קשור למה ששלחת. המילים נשארות בטלפון.',
  st_arrived:'ההערכה הגיעה', st_arrived_s:'בערך {p} חלבון, {k}, לכל מה שבצילום.', st_arrived_n:'בערך {p} חלבון, {k}, לכל המנה.',
  st_quota:'ההערכות של היום נגמרו', st_quota_s:'יהיו חדשות מחר.', st_quota_mid:'יהיו חדשות מחר. את המנה הזו אפשר לרשום עכשיו ממרכיבים.',
  st_nokey:'כדי לקבל הערכה מצילום צריך להוסיף מפתח', st_account:'ההערכות לא זמינות כרגע', st_account_s:'כדאי לבדוק את המפתח או את הקרדיט.', to_settings:'להגדרות',
  st_unknown:'לא זיהינו מה המנה', st_unknown_s:'שם או כמה מילים יעזרו.', st_refused:'לא התקבלה הערכה למנה הזו', st_cut:'לא הצלחנו להעריך את המנה', st_other_s:'אפשר לרשום אותה ממרכיבים, או לתאר במילים ולנסות שוב.',
  log_wait:'לרשום, וההערכה תיספר לבד', log_wait_off:'כשתהיה רשת והאפליקציה פתוחה', log_wait_busy:'האפליקציה תמשיך לנסות, גם בפתיחה הבאה', fill_now:'לקבל מספר עכשיו, גם בלי רשת',
  retry:'לנסות שוב', reshoot:'לצלם שוב', in_words:'לתאר במילים', to_list:'להמשיך לרשימת המרכיבים', similar:'דומה, מהמאגר',
  logged_wait:'נרשם. ההערכה תיספר לבד', mark_ai:'הערכה', mark_list:'ממרכיבים', fill_in:'למלא',
  est_line:'מתוכם בהערכה: {p} חלבון, {k}', wait_line_one:'הסכום עוד לא כולל מנה אחת שמחכה להערכה', wait_line:'הסכום עוד לא כולל {n} מנות שמחכות להערכה',
  fail_line_one:'הסכום לא כולל מנה אחת בלי הערכה', fail_line:'הסכום לא כולל {n} מנות בלי הערכה',
  row_offline:'מחכה לרשת. ההערכה תיספר לבד', row_busy:'השירות עמוס. ההערכה תיספר לבד', row_running:'ה-AI מעריך עכשיו', row_quota:'מחכה להערכות של מחר. תיספר לבד', row_failed:'אין הערכה',
  key_1:'נוצר ב-Google AI Studio ונשמר רק בטלפון הזה.', key_2:'במפתח חינמי Google משתמשת בצילומים ובמילים לשיפור המוצרים שלה, ואנשים עשויים לראות אותם. במפתח של פרויקט עם חיוב, לא.', key_3:'איך יודעים: {a}, פרויקט עם חיוב מסומן Paid.', key_page:'בעמוד המפתחות',
  st_spend_s:'נגמרה תקרת ההוצאה ב-Google. {a}', st_rate_s:'אולי נגמרה המכסה או תקרת ההוצאה ב-Google. {a}', in_studio:'אפשר לבדוק ב-AI Studio.', row_rate:'עדיין עמוס. אולי נגמרה מכסה ב-Google',
  why_account:'המפתח או הקרדיט לא עבדו.', why_spend:'נגמרה תקרת ההוצאה ב-Google.', photo_kept:'הצילום שמור כאן.', arrived_high:'ההערכה של {x} גבוהה מהרגיל', check_high:'כדאי לבדוק כמויות.', row_high:'גבוה מהרגיל',
  arrived_one:'ההערכה של {x} הגיעה', arrived_s:'נספרה {d}: בערך {p} חלבון, {k}. אכלת {a}', arrived_many:'הגיעו {n} הערכות', arrived_row:'{d}, בערך {p} חלבון, {k}',
  in_today:'היום', in_yesterday:'אתמול', in_date:'ב-{d}', check_amounts:'לבדוק כמויות', ok:'בסדר',
  failed_one:'לא הצלחנו להעריך את {x}', failed_s:'אפשר לרשום אותה ממרכיבים. הצילום שמור כאן', failed_n:'אפשר לרשום אותה ממרכיבים.', fill_items:'למלא מרכיבים', del_entry:'למחוק את המנה',
  draft_q:'להמשיך עם {x}?', draft_s:'עוד לא נרשמה.', cont:'להמשיך', del:'למחוק', draft_gone:'הטיוטה נמחקה', dish_gone:'נמחק מהמאגר'
});
Object.assign(T.en, {
  p_g:'{n} g protein', k_cal:'{n} kcal', big_g:'{n} g', big_k:'{n} calories', about:'about',
  one_g:'{n} g', many_g:'{n} g', one_ml:'{n} ml', many_ml:'{n} ml', one_cup:'{n} cup', many_cup:'{n} cups',
  one_tbsp:'{n} tbsp', many_tbsp:'{n} tbsp', one_tsp:'{n} tsp', many_tsp:'{n} tsp',
  em_g:'g', em_ml:'ml', em_cup:'cups', em_tbsp:'tbsp', em_tsp:'tsp', em_unit:'units',
  part_quarter:'¼', part_half:'Half', part_three:'¾', part_all:'All', serving_dish:'dish', serving_unit:'1 unit',
  back:'Back', next:'Continue', update:'Update', add:'Add', pick:'Pick', amount:'Amount', redo:'Redo', undone:'Undone',
  not_saved:'Not saved. Try again', remove_x:'Remove {x}', change_aria:'{x}, {p}. Change', change_amount_aria:'{x}, {p}. Change amount',
  change_part_aria:'{x}, {p}. Change the part', log_dish_aria:'Log {x}, {p}', added_part:'Added: {p}',
  not_in_db:'“{q}” is not in the database yet.', what_have:'What do you have?', way_label:'A package with a label', way_label_s:'Copy two numbers',
  way_dish:'A dish without a label', way_dish_s:'Photograph or describe it', other_dish:'A different dish? Photograph or describe it', what_ate:'What did you eat',
  lab_head:'Nutrition facts', lab_kcal:'Energy (calories)', lab_protein:'Protein (g)', lab_aria:'On the package table: the calories row and the protein row',
  basis_aria:'The label values are', basis_g:'Per 100 g', basis_ml:'Per 100 ml', basis_unit:'Per unit', f_kcal:'Calories', f_protein:'Protein, in grams',
  lab_swap:'The protein alone is worth more calories than written. Were the numbers swapped?',
  lab_kj_g:'100 g never has more than 900 calories. This may be the kilojoule number, or per unit.',
  lab_kj_ml:'100 ml never has more than 900 calories. This may be the kilojoule number, or per unit.',
  lab_p_g:'100 g never has more than 100 g of protein. This may be the number per unit.', lab_p_ml:'100 ml never has more than 100 g of protein. This may be the number per unit.',
  how_much:'How much did you eat?', how_much_ml:'How much did you drink?', how_aria:'How to measure', how_part:'Part of pack', how_part_ml:'Part of bottle', how_amount_g:'Grams', how_amount_ml:'ml', how_units:'Units',
  pack_g:'Grams written on the package', pack_ml:'ml written on the bottle', part_of_g:'How much of it', part_of_ml:'How much of it',
  ate_g:'Grams eaten', ate_ml:'ml drunk', ate_units:'How many', in_pack:'How many in the pack', num_empty:'Protein and calories will show here',
  over_pack:'The package says {n}. Were there two?', to_today:'today', to_yesterday:'yesterday', to_date:'{d}', log_to:'Log for {d}',
  added_saved:'Added and saved', updated:'Updated',
  need_name:'It needs a name, to find it next time.', dish_title:'A dish without a label', shoot:'Photograph the dish', shoot_s:'The whole plate, before the first bite', gallery:'Choose from the gallery', or_write:'Or write what you ate',
  write_ph:'e.g. chicken pad thai', get_est:'Get an AI estimate', fill_self:'Fill in ingredients myself', your_photo:'Your photo', replace:'Replace',
  what_ate_opt:'What did you eat (optional)', hidden_q:'What does the photo not show? (optional)', hidden_help:'Most useful: how much chicken, meat or tofu there was, and whether it was oily.',
  privacy:'The photo is sent to an outside AI service for analysis, and we do not keep it.', details:'Details', first_hint:'This is an estimate. It can be corrected before logging', last_one:'One estimate left for today',
  priv_title:'Where the photo goes', priv_1:'The reduced photo and what you wrote go from this phone straight to Google’s Gemini API. A correction in words also sends the list of ingredients, with the amounts and what was removed from it. The diary, the targets and the place the photo was taken are not sent.',
  priv_2:'With a key from a project that has billing, Google does not use the content to improve its products. It keeps it for a limited time, to detect prohibited use and to meet legal requirements.',
  priv_3:'With a free key, without billing, Google uses the content to improve its products, and human reviewers may see it. Better not to photograph people or personal details.',
  priv_link:'Google’s terms', bad_photo:'That photo could not be opened. Try another one',
  waiting:'The AI is estimating the ingredients', wait_long:'This is taking longer than usual', stop:'Stop',
  cap_ai:'AI estimate, for all that is in the photo', cap_ai_fixed:'AI estimate with your correction, for all that is in the photo', cap_ai_words:'AI estimate after what you wrote, for all that is in the photo',
  cap_ai_n:'AI estimate, for the whole dish', cap_ai_fixed_n:'AI estimate with your correction, for the whole dish', cap_ai_words_n:'AI estimate after what you wrote, for the whole dish',
  cap_list:'From ingredients you picked', cap_mine:'Your number, for the whole dish', sum_aria:'{p}, {k}. Type another number', prev_est:'Back to the previous estimate', amounts_ok:'Do the amounts look right?',
  src_wrote:'You wrote “{q}”', src_wrote_guess:'You wrote “{q}”. The amount is a <strong>guess</strong>', src_guess:'<strong>A guess</strong>', src_unseen:'<strong>A guess</strong>, not seen in the photo',
  src_photo:'In the photo', src_fixed:'<strong>Corrected</strong>.', src_back:'Back to {a}', src_like:'Instead of {x}',
  add_item:'Add an ingredient', fix_words:'Correct in words', save_db:'Save for next time', save_ai:'The whole dish, with the corrections', save_list:'The whole dish, with its ingredients', save_later:'Once it has numbers',
  part_photo:'How much of what is in the photo did you eat', part_dish:'How much of the dish did you eat', now_empty:'Protein and calories for {d} will show here', now_line:'For {d}:', del_dish:'Delete the dish from the database',
  how_was:'How much was there', ai_guess:'The AI assumed {a}', whole:'The whole dish', not_in_dish:'No {x} in the dish', out_list:'Remove from the list', taken_out:'Removed: {x}',
  words_q:'What is wrong?', words_help:'Amounts you corrected will stay. This is one more of today’s estimates.', words_go:'Get a corrected estimate',
  mine_title:'Your number', mine_help:'For the whole dish, for example from the menu. After this the list no longer changes the total.', mine_drop:'Back to the total of the list',
  name_title:'Dish name', name_none:'Unnamed dish', search_db:'Search the database', per_100_g:'{p} per 100 g', per_100_ml:'{p} per 100 ml', per_cup:'{p} per cup', per_tbsp:'{p} per tbsp', per_tsp:'{p} per tsp', per_unit:'{p} each',
  was_oil:'Was there oil?', was_sauce:'Was there sauce?', which_oil:'Which oil?', which_sauce:'Which sauce?', yes:'Yes', no:'No', ingredient:'Ingredient', not_in:'Not in the database.', closest:'What is it closest to?', kind_aria:'Kind',
  like_carb:'Carb', like_protein:'Protein', like_veg:'Vegetable', like_fat:'Fat',
  st_offline:'No connection', st_offline_s:'The photo stays on the phone until the estimate arrives.', st_offline_n:'The words stay on the phone until the estimate arrives.',
  st_slow:'This is taking too long', st_slow_s:'The estimate may still arrive. You can log without waiting for it.',
  st_busy:'The estimate service is busy', st_busy2:'Still busy', st_busy_s:'It is not about what you sent. The photo stays on the phone.', st_busy_n:'It is not about what you sent. The words stay on the phone.',
  st_arrived:'The estimate arrived', st_arrived_s:'About {p} protein, {k}, for all that is in the photo.', st_arrived_n:'About {p} protein, {k}, for the whole dish.',
  st_quota:'Today’s estimates are used up', st_quota_s:'There will be new ones tomorrow.', st_quota_mid:'There will be new ones tomorrow. This dish can be logged now from its ingredients.',
  st_nokey:'To get an estimate from a photo, add a key', st_account:'Estimates are not available right now', st_account_s:'Check the key or the credit.', to_settings:'Settings',
  st_unknown:'We could not tell what the dish is', st_unknown_s:'A name or a few words will help.', st_refused:'No estimate was given for this dish', st_cut:'We could not estimate the dish', st_other_s:'It can be logged from its ingredients, or described in words and tried again.',
  log_wait:'Log it, the estimate will be added', log_wait_off:'When there is a connection and the app is open', log_wait_busy:'The app keeps trying, also the next time it opens', fill_now:'Get a number now, even offline',
  retry:'Try again', reshoot:'Take another photo', in_words:'Describe in words', to_list:'Continue to the ingredients', similar:'Similar, from the database',
  logged_wait:'Logged. The estimate will be added', mark_ai:'Estimate', mark_list:'From ingredients', fill_in:'Fill in',
  est_line:'Of which estimated: {p} protein, {k}', wait_line_one:'The total does not include one dish waiting for an estimate', wait_line:'The total does not include {n} dishes waiting for an estimate',
  fail_line_one:'The total does not include one dish without an estimate', fail_line:'The total does not include {n} dishes without an estimate',
  row_offline:'Waiting for a connection', row_busy:'Service busy. Will be added by itself', row_running:'The AI is estimating now', row_quota:'Waiting for tomorrow’s estimates', row_failed:'No estimate',
  key_1:'Created in Google AI Studio and kept on this phone only.', key_2:'With a free key, Google uses the photos and the words to improve its products, and people may see them. With a key from a project that has billing, it does not.', key_3:'How to tell: {a}, a project with billing is marked Paid.', key_page:'on the keys page',
  st_spend_s:'The spending cap at Google was reached. {a}', st_rate_s:'The quota or the spending cap at Google may have run out. {a}', in_studio:'Check in AI Studio.', row_rate:'Still busy. A Google quota may have run out',
  why_account:'The key or the credit did not work.', why_spend:'The spending cap at Google was reached.', photo_kept:'The photo is kept here.', arrived_high:'The estimate for {x} is higher than usual', check_high:'The amounts are worth checking.', row_high:'higher than usual',
  arrived_one:'The estimate for {x} arrived', arrived_s:'Counted {d}: about {p} protein, {k}. You ate: {a}', arrived_many:'{n} estimates arrived', arrived_row:'{d}, about {p} protein, {k}',
  in_today:'today', in_yesterday:'yesterday', in_date:'on {d}', check_amounts:'Check amounts', ok:'OK',
  failed_one:'We could not estimate {x}', failed_s:'It can be logged from its ingredients. The photo is kept here', failed_n:'It can be logged from its ingredients.', fill_items:'Fill in ingredients', del_entry:'Delete the dish',
  draft_q:'Continue with {x}?', draft_s:'Not logged yet.', cont:'Continue', del:'Delete', draft_gone:'Draft deleted', dish_gone:'Deleted from the database'
});

/* ---------------- small pieces of markup ---------------- */
const ic = (d, size=24, w=1.8) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  pack:'<path d="M6 3h12l1 3v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6z"/><path d="M8 11h8M8 14h8M8 17h5"/>',
  plate:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', plus:'<path d="M12 5v14M5 12h14"/>', pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  camera:'<path d="M4 8h3l1.6-2.5h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',
  offline:'<path d="M4 4l16 16M8.5 15.5a5 5 0 0 1 5.5-1M5.5 12.3a9.5 9.5 0 0 1 3.7-2.2M2.5 9.2a14 14 0 0 1 4-2.5M12.5 9.6a9.5 9.5 0 0 1 6 2.7M10.5 5.6a14 14 0 0 1 11 3.6"/><circle cx="12" cy="19" r=".6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>', done:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5"/>',
  ask:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.6v.1"/>',
  spin:'<path d="M12 3a9 9 0 1 0 9 9"/>'
};
const btn = (a, text, kind='primary', off) => `<button class="btn btn--${kind}" data-a="${a}" data-k="${a}"${off?' disabled':''}>${text}</button>`;
const link = (a, text, cls='') => `<button class="textbtn ${cls}" data-a="${a}" data-k="${a}">${text}</button>`;
const out = (url, text) => `<a class="lnk" href="${url}" target="_blank" rel="noopener">${text}</a>`;
const studio = () => out('https://aistudio.google.com/billing', t('in_studio'));
const hint = s => `<p class="hint">${s}</p>`;
const note = s => s ? `<p class="note">${ic(I.warn,20)}<span>${s}</span></p>` : '';
const live = (key, html) => `<div class="live" data-live="${key}">${html}</div>`;
const field = (k, label, val, o={}) => `<label class="fld"><span class="fld__label">${label}</span>${o.em?'<span class="unit">':''}<input type="text" data-f="${k}" data-k="${k}" value="${esc(val==null?'':val)}"${o.num?' inputmode="decimal"':''}${o.ph?` placeholder="${esc(o.ph)}"`:''} autocomplete="off" enterkeyhint="${o.go||'done'}">${o.em?`<em>${o.em}</em></span>`:''}</label>`;
/* one choice out of a few, as radios: arrows move, the check carries the state */
function seg(name, options, val, label){
  const none = !options.some(o=>o[0]===val);
  return `<div class="seg" role="radiogroup" aria-label="${esc(label)}">${options.map(([v,text],i)=>{
    const on = v===val;
    return `<button role="radio" aria-checked="${on}" tabindex="${on||(none&&i===0)?0:-1}" data-a="seg" data-seg="${name}" data-v="${v}" data-k="${name}-${v}">${on?ic(I.check,14,2.6):''}${text}</button>`;
  }).join('')}</div>`;
}
const partSeg = (name, val, label) => `<div class="fldset"><span class="fld__label">${label}</span>${seg(name, PARTS.map(([v,k])=>[v,t(k)]), val, label)}</div>`;
/* protein first, calories second */
function sumHTML(m, cap, o={}){
  const a = o.about ? t('about')+' ' : '', row = `<span class="sum__row"><span class="sum__p">${a}<b>${rnd(m.protein).toLocaleString('en-US')}</b> ${t('p_g',{n:''}).trim()}</span><span class="sum__k">${a}<b>${rnd(m.kcal).toLocaleString('en-US')}</b> ${t('f_kcal').toLowerCase()}</span></span>`;
  const top = `<span class="sum__cap">${cap}${o.edit?` <span class="pen">${ic(I.pen,14,2.2)}</span>`:''}</span>`;
  const said = t('sum_aria',{p:a+t('p_g',{n:rnd(m.protein)}), k:a+t('big_k',{n:rnd(m.kcal)})});
  return `<div class="sum">${o.edit ? `<button class="sum__edit" data-a="mine" data-k="mine" aria-label="${esc(cap+'. '+said)}">${top}${row}</button>` : top+row}</div>`;
}
const switchRow = (sub, on) => `<label class="card row"><span>${t('save_db')}<small class="sum__cap">${sub}</small></span><input class="switch" type="checkbox" role="switch" data-f="save" data-k="save"${on?' checked':''}></label>`;
const pic = (src, size) => src ? `<img class="pic pic--${size}" src="${src}" alt="${esc(t('your_photo'))}">` : '';
const notice = (icon, title, sub, more='') => `<div class="notice"><div class="notice__top">${icon?ic(I[icon]):''}<div><b>${title}</b><p>${sub}</p></div></div>${more}</div>`;
const waysHTML = () => [['label','pack','way_label'],['ask','plate','way_dish']].map(([s,i,k])=>
  `<button class="pick" data-way="${s}" data-k="way-${s}">${ic(I[i],28)}<span><b>${t(k)}</b><small>${t(k+'_s')}</small></span></button>`).join('');
const dayName = (date, key) => date===todayStr() ? t(key+'_today') : date===shiftDate(todayStr(),-1) ? t(key+'_yesterday') : t(key+'_date',{d:date.slice(8)+'/'+date.slice(5,7)});
const logText = () => t('log_to',{d:dayName(F.date,'to')});
/* one line for a screen reader. It lives outside the sheets, so it is never cut off by one */
function say(msg){ const el = document.getElementById('live'); el.textContent = ''; setTimeout(()=>{ el.textContent = msg; }, 60); }
/* a typed number: 1,030 is a thousand and 7,5 is seven and a half */
function parseNum(s){
  s = String(s==null?'':s).trim();
  if(/^\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g,'');
  s = s.replace(',','.');
  return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
}

/* ---------------- state ---------------- */
let F = null, PHOTO = '', DRAFTS = { key:'drafts', list:[] };
let draftTimer = 0, waitTimer = 0;

const freshFlow = more => Object.assign({ id:uid(), date:curDate, name:'', screen:'ways', basis:'g', part:null, save:true, asked:{} }, more);
function newFlow(name, screen){
  if(searching) exitSearch();
  showFlow(freshFlow({ name, screen, unnamed:!name }));
}
async function showFlow(f, photoId){
  F = f; PHOTO = '';
  if(f.photo) PHOTO = await getPhoto(photoId||f.id).catch(()=>'');
  if(F!==f) return;
  if(f.photo && !PHOTO && !f.edit) f.photo = false;
  hideToast();
  openSheet('sheetFlow');
  paint(true);
  SHEET.h = SHEET.el.getBoundingClientRect().height || innerHeight;
}
/* what counts as filled: more than the name that was typed in search */
const worthKeeping = f => !f.edit && !f.amt?.foodId && !!(f.kcal || f.protein || f.photo || f.words || (f.dish && f.dish.items.length) || (f.screen!=='ways' && f.screen!=='label' && f.typed));
function draftList(f){
  const list = DRAFTS.list.filter(d=>d.id!==f.id);
  return worthKeeping(f) ? list.concat(JSON.parse(JSON.stringify(f))) : list;
}
function saveDraft(){
  clearTimeout(draftTimer);
  if(!F || F.edit) return;
  DRAFTS.list = draftList(F);
  idbPut('meta', DRAFTS).catch(e=>console.warn('draft not saved', e));
}
/* called when the sheet starts to close, however it was closed */
function leaveFlow(){
  clearInterval(waitTimer);
  if(!F) return;
  const f = F;
  saveDraft(); F = null; PHOTO = '';
  if(!f.edit && !worthKeeping(f)) stopRun(f.id);
  renderNotices();
}
/* the day was saved: the draft goes with it, and the sheet closes on the result */
function doneFlow(date){
  clearInterval(waitTimer); clearTimeout(draftTimer);
  F = null; PHOTO = '';
  closeSheets(); render();
  if(date===curDate) window.scrollTo({ top:0, behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth' });
}
const dropDraftOps = id => { DRAFTS.list = DRAFTS.list.filter(d=>d.id!==id); return [['meta', DRAFTS], ['meta', null, photoKey(id)]]; };

/* writes one entry, new or changed, with its food, and returns the way back and forth */
async function putEntry(date, entry, food, ops=[]){
  let before = null;
  const foodBefore = food && FMAP[food.id];
  const put = more => changeDay(date, day=>{
    const i = day.entries.findIndex(e=>e.eid===entry.eid);
    if(i>=0){ before = day.entries[i]; day.entries[i] = entry; } else day.entries.push(entry);
    return (food ? [['foods', food]] : []).concat(more);
  });
  await put(ops);
  return {
    undo: () => changeDay(date, day=>{
      const i = day.entries.findIndex(e=>e.eid===entry.eid);
      if(before){ if(i>=0) day.entries[i] = before; else day.entries.push(before); }
      else if(i>=0) day.entries.splice(i,1);
      if(entry.pending) stopRun(entry.pending.id);
      return food ? [foodBefore ? ['foods', foodBefore] : ['foods', null, food.id]] : [];
    }).then(()=>relearn(entry.food_id)).then(queueTick),
    redo: () => put([]).then(queueTick)
  };
}

/* ---------------- a package: two numbers, then how much ---------------- */
function labelCheck(){
  const k = parseNum(F.kcal), p = parseNum(F.protein), per100 = F.basis!=='unit';
  if(per100 && k>900) return { stop:t('lab_kj_'+F.basis) };
  if(per100 && p>100) return { stop:t('lab_p_'+F.basis) };
  if(isNaN(k) || isNaN(p)) return { stop:'' };
  return { warn: p*4>k+1 ? t('lab_swap') : '' };
}
/* the amount in the screen as a multiple of what the numbers are for, or null while something is missing */
function amountNow(){
  const a = F.amt, part = a.part, pack = parseNum(a.pack);
  let n = NaN;
  if(a.unit==='unit' || a.how==='count') n = parseNum(a.count);
  else if(a.how==='part') n = pack*part;
  else if(a.how==='amount') n = parseNum(a.amount);
  else n = pack*parseNum(a.count)/parseNum(a.packUnits);
  if(!(n>0) || !isFinite(n) || n>20000) return null;
  n = Math.round(n*100)/100;
  return { n, q:n/a.per, kcal:a.kcal*n/a.per, protein:a.protein*n/a.per };
}
function amountScreen(){
  const a = F.amt, ml = a.unit==='ml', w = weighed(a.unit), r = amountNow();
  const editing = !!a.eid;
  let body = '';
  if(!w) body = field('count', t('ate_units'), a.count, {num:1, em:t('em_unit')});
  else {
    const hows = [['part',t(ml?'how_part_ml':'how_part')], ['amount',t('how_amount_'+a.unit)]];
    if(!editing || a.packUnits) hows.push(['units',t('how_units')]);
    body = `<div class="fldset">${seg('how', hows, a.how, t('how_aria'))}</div>`;
    if(a.how!=='amount') body += field('pack', t('pack_'+a.unit), a.pack, {num:1, em:t('em_'+a.unit)});
    if(a.how==='part') body += partSeg('apart', a.part, t('part_of_'+a.unit));
    if(a.how==='amount') body += field('amount', t('ate_'+a.unit), a.amount, {num:1, em:t('em_'+a.unit)})
      + `<div class="presets">${[50,100,150,200].map(n=>`<button class="btn btn--secondary" data-a="preset" data-v="${n}" data-k="pre-${n}" aria-label="${amountText(n,a.unit)}">${n}</button>`).join('')}</div>`;
    if(a.how==='units') body += `<div class="grid2">${field('count', t('ate_units'), a.count, {num:1})}${field('packUnits', t('in_pack'), a.packUnits, {num:1})}</div>`;
    const pack = parseNum(a.pack);
    body += live('over', r && pack>0 && r.n>pack+0.5 ? note(t('over_pack',{n:bdi(amountText(pack,a.unit))})) : '');
  }
  if(F.unnamed) body = field('name', t('what_ate'), F.name) + live('noname', note(F.nameless && !F.name.trim() ? t('need_name') : '')) + body;
  const cap = r ? (w ? amountText(r.n,a.unit) : a.serving ? num(r.n)+' × '+servingText(a.serving) : num(r.n)+' '+t('em_unit')) : '';
  return {
    title: editing ? esc(F.name) : t(ml?'how_much_ml':'how_much'), left: editing ? 'cancel' : 'back',
    body, foot: (r ? sumHTML(r, bdi(cap)) : `<p class="nowline nowline--empty">${t('num_empty')}</p>`)
      + btn('logAmount', editing ? t('update') : logText(), 'primary', !r),
    focus: !w ? 'count' : a.how==='amount' ? 'amount' : a.pack ? '' : 'pack'
  };
}
function toAmount(){
  const old = F.amt || {};
  F.amt = Object.assign({ how:'part', part:null }, old, { unit:F.basis, per:F.basis==='unit'?1:100, kcal:parseNum(F.kcal), protein:parseNum(F.protein) });
  if(old.unit!==F.amt.unit){ F.amt.pack=''; F.amt.amount=''; F.amt.count=''; }
  go('amount');
}
/* the amount of a row in the diary, opened from its number */
function openAmount(date, eid){
  changeDayRead(date, eid, e=>{
    const f = FMAP[e.food_id] || {}, m = entryMeasure(e) || { unit:'unit', per:1 }, last = f.last || {}, w = weighed(m.unit), n = e.qty*m.per;
    // the pack and the part are offered again only if they still say what this row holds
    const same = Math.abs((last.amount||0)-n)<0.01;
    showFlow(freshFlow({ date, name:foodName(e), screen:'amount', edit:{eid}, amt:{
      eid, foodId:e.food_id, unit:m.unit, per:m.per, kcal:e.kcal, protein:e.protein, serving:w ? '' : (f.serving_label==='1 יחידה'||f.serving_label==='1 unit' ? '' : f.serving_label),
      how: w ? (same && last.how==='part' ? 'part' : 'amount') : 'count', part: same ? last.part||null : null, pack:f.pack||'', packUnits:f.pack_units||'',
      amount: w ? String(weighedRound(n)) : '', count: w ? '' : String(Math.round(e.qty*100)/100) } }));
  });
}
async function changeDayRead(date, eid, fn){
  const day = curDay.date===date ? curDay : await idbGet('days', date);
  const e = day && day.entries.find(x=>x.eid===eid);
  if(e) fn(e);
}
async function logAmount(){
  const a = F.amt, r = amountNow(); if(!r) return;
  if(F.unnamed && !F.name.trim()){ F.nameless = true; paint(); flowEl('[data-k="name"]').focus(); say(t('need_name')); return; }
  const w = weighed(a.unit), date = F.date, id = F.id;
  const last = { amount:r.n, how:a.how, part:a.how==='part' ? a.part : null };
  const pack = parseNum(a.pack), units = parseNum(a.packUnits);
  const keep = f => { if(w){ f.last = last; if(pack>0) f.pack = pack; if(units>0) f.pack_units = units; } return f; };
  let entry, food, ops = [], msg;
  if(a.eid){
    await changeDayRead(date, a.eid, e=>{ entry = JSON.parse(JSON.stringify(e)); });
    if(!entry) return;
    entry.qty = r.q; if(w){ entry.unit = a.unit; entry.per = a.per; }
    food = FMAP[a.foodId] && w ? keep(Object.assign({}, FMAP[a.foodId])) : null;
    msg = t('updated');
  } else {
    const name = F.name.trim();
    food = keep({ id:slug(name), name_he:name, name_en:name, kcal:a.kcal, protein_g:a.protein,
      serving_label: w ? '100'+a.unit : t('serving_unit'), kind:'atomic', components:[], category:'snack', favorite:false, use_count:1, last_used:Date.now() });
    if(FMAP[food.id]) food.id += '-'+Math.random().toString(36).slice(2,6);
    entry = { eid:uid(), food_id:food.id, name_he:name, name_en:name, kcal:a.kcal, protein:a.protein, carbs:0, fat:0, qty:r.q, at:new Date().toISOString() };
    if(w){ entry.unit = a.unit; entry.per = a.per; }
    ops = dropDraftOps(id); msg = t('added_saved');
  }
  await finish(date, entry, food, ops, msg);
}
let finishing = false;
async function finish(date, entry, food, ops, msg){
  if(finishing) return; finishing = true;
  clearTimeout(draftTimer);
  try{
    const way = await putEntry(date, entry, food, ops);
    doneFlow(date); offerUndo(msg, way.undo, way.redo); buzz();
  }catch(err){ notSaved(err); }             // the sheet stays open with everything in it
  finally{ finishing = false; }
}

/* ---------------- a dish: photo, words, list ---------------- */
const canAsk = () => SECRETS.gemini_key ? (estimatesLeft()>0 ? '' : 'quota') : 'account';
const spendNotice = () => notice('key', t('st_account'), t('st_spend_s',{a:studio()}));
const settingsLink = () => `<button class="lnk" data-a="settings" data-k="settings">${t('to_settings')}</button>`;
/* a key that is missing is not a fault, so it is not worded as one */
const accountNotice = () => SECRETS.gemini_key ? notice('key', t('st_account'), `${t('st_account_s')} ${settingsLink()}`) : notice('key', t('st_nokey'), settingsLink());
function similarDishes(){
  const words = norm(F.name).split(/\s+/).filter(w=>w.length>1);
  const score = f => words.filter(w=>norm(f.name_he).includes(w) || norm(f.name_en).includes(w)).length;
  return FOODS.filter(f=>f.kind==='dish').map(f=>[score(f),f]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
}
const flowName = () => (F.name||'').trim() || t('dish_title');
const nameTitle = () => `<button data-a="rename" data-k="rename">${bdi(flowName())} <span class="pen">${ic(I.pen,14,2.2)}</span></button>`;
const partLabel = () => t(F.photo ? 'part_photo' : 'part_dish');

function startEstimate(fix){
  F.name = (F.name||'').trim(); F.words = (F.words||'').trim();
  AI.hinted = true; saveAI();
  F.fixing = !!fix;
  const input = { photo:PHOTO, name:F.name, words:F.words, fix };
  F.sentAt = Date.now();
  const id = F.id;
  startRun(id, input, (dish, err)=>flowAnswer(id, dish, err));
  go('wait');
}
/* the answer finds whoever holds the dish now: the open sheet, a draft, or a row in the diary */
function flowAnswer(id, dish, err){
  if(F && F.id===id && !F.edit){ F.fixing ? tookFix(dish, err) : tookEstimate(F, dish, err); return; }
  const d = DRAFTS.list.find(x=>x.id===id);
  if(d){
    if(dish){ if(d.fixing) mergeFix(d, dish); else setEstimate(d, dish); d.screen = 'list'; }
    else d.screen = d.fixing ? 'list' : 'ask';
    d.fixing = false;
    idbPut('meta', DRAFTS).catch(()=>{});
    return;
  }
  const w = waitingDishes().find(x=>x.id===id);
  if(w) queueAnswer(w, dish, err);
}
function setEstimate(f, dish){
  f.dish = { items:dish.items, mine:null, est:'ai', photo:!!f.photo };
  // a short typed name stays. A long description becomes the name the AI gave
  if((!f.name || f.name.length>32) && dish.name_he){ if(f.name && !f.photo) f.words = f.words || f.name; f.name = LANG==='he' ? dish.name_he : dish.name_en||dish.name_he; }
  f.name_en = dish.name_en;
}
function saySum(prefix){ const m = dishTotal(F.dish); say(`${prefix}. ${t('about')} ${t('p_g',{n:m.protein})}, ${t('big_k',{n:m.kcal})}`); }
function tookEstimate(f, dish, err){
  if(dish){
    setEstimate(f, dish);
    if(f.screen==='wait'){ go('list'); saySum(flowName()); }
    else if(f.screen==='stuck' || f.screen==='rename'){ f.stuck = 'arrived'; if(f.screen==='stuck'){ paint(); saySum(t('st_arrived')); } }
    return;
  }
  f.after = err.after||0; f.ran = !!err.ran;
  const again = f.stuck==='busy' && err.why==='busy';
  f.rate = err.rate ? (f.rate||0)+1 : 0;
  f.stuck = err.why; f.again = again;
  if(f.screen==='wait' || f.screen==='stuck') go('stuck');
}
/* a correction in words. The new list is the whole dish, so what it left out is out, and three things are guarded:
   an amount that was corrected by hand stays, unless the new words give another number for it,
   a row that was removed by hand does not come back, and a guarded row that went missing is offered back. */
const nameWords = s => norm(s).split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1);
const shareWord = (a, b) => { const w = nameWords(b); return nameWords(a).some(x=>w.includes(x)); };
const saidIn = (text, name) => nameWords(name).some(w=>norm(text).includes(w));
/* breast of turkey is not breast of chicken: the names share a word, so what tells is the word that is new.
   A name that only adds a word is the same row, said more exactly */
const newWords = (n, old, k) => nameWords(n[k]).filter(w=>!nameWords(old[k]).includes(w));
const wordsAsked = (text, n, old) => ['name_he','name_en'].some(k=>newWords(n, old, k).some(w=>norm(text).includes(w)));
const otherFood = (n, old) => newWords(n, old, 'name_he').length>0 && newWords(old, n, 'name_he').length>0;
function mergeFix(f, dish){
  const text = f.fix||'', was = f.dish.items, ids = new Set(was.map(i=>i.id));
  let items = dish.items.filter(n=>ids.has(n.was) || saidIn(text, n.name_he) || !(f.removed||[]).some(r=>norm(r)===norm(n.name_he)));
  const fresh = new Set(items.filter(n=>!ids.has(n.was)));
  const dropped = [];
  for(const old of was){
    const own = old.src==='list' || old.src==='like';
    if(!old.fixed && !own) continue;
    const asked = n => dish.gone.includes(old.id) || wordsAsked(text, n, old);      // the correction is about this row's food
    // the model is asked to keep the id of each row. When it didn't, the name tells
    const n = items.find(x=>x.was===old.id) || [...fresh].find(x=>norm(x.name_he)===norm(old.name_he)) || [...fresh].find(x=>shareWord(x.name_he, old.name_he) && !(otherFood(x, old) && asked(x)));
    if(!n){
      // gone on purpose: said so, named in the words, or something new took its place. Otherwise it was only forgotten
      if(dish.gone.includes(old.id) || saidIn(text, old.name_he) || fresh.size) dropped.push(old); else items.push(old);
      continue;
    }
    fresh.delete(n);
    if(n.src==='written' && /\d/.test(n.quote) && text.includes(n.quote)) continue;       // the newer words win
    if(shareWord(n.name_he, old.name_he) && (own || n.unit!==old.unit) && !asked(n)){ items = items.map(x=>x===n ? old : x); continue; }
    // the request gave this amount, so numbers that came in another unit are for the same amount
    if(n.unit!==old.unit) Object.assign(n, { unit:old.unit, base:old.amount });
    Object.assign(n, { amount:old.amount, ai:old.ai||old.amount, fixed:!!old.fixed });
  }
  f.prev = f.dish;
  f.dish = { items, mine:null, est:'ai', photo:!!f.photo, reworded:true };
  return dropped;
}
function offerBack(list){
  const id = F.id;
  showToast(t('taken_out',{x:list.map(foodName).join(', ')}), t('undo'), ()=>{ hideToast(); if(F && F.id===id){ F.dish.items = F.dish.items.concat(list); go('list'); saySum(t('whole')); } });
}
function tookFix(dish, err){
  F.fixing = false;
  if(dish){
    const dropped = mergeFix(F, dish);
    go('list'); saySum(t('st_arrived'));
    if(dropped.length) offerBack(dropped);
    return;
  }
  const key = { offline:'st_offline', busy:'st_busy', slow:'st_slow', account:'st_account', spend:'st_account', quota:'st_quota', refused:'st_refused' }[err.why] || 'st_cut';
  go('list'); showToast(t(key));
}
function sourceNote(i){
  if(i.fixed && i.ai) return `${t('src_fixed')} <button class="lnk" data-a="unfix" data-id="${i.id}" data-k="unfix-${i.id}">${t('src_back',{a:bdi(i.unit==='g'||i.unit==='unit' ? num(i.ai) : amountText(i.ai,i.unit))})}</button>`;
  if(i.like) return t('src_like',{x:bdi(i.like)});
  if(i.src==='list') return '';
  if(i.quote) return t(i.src==='written' ? 'src_wrote' : 'src_wrote_guess', {q:bdi(i.quote)});
  if(i.src==='photo') return t('src_photo');
  return t(F.dish.photo && !i.seen ? 'src_unseen' : 'src_guess');
}
function itemRow(i){
  const m = itemMacros(i), name = foodName(i), n = sourceNote(i), amt = amountText(i.amount, i.unit);
  const plain = n.replace(/<[^>]+>/g,'');
  return `<div class="ing"><div><b>${esc(name)}</b><small>${pText(m.protein)} · ${kText(m.kcal)}</small>${n?`<small>${n}</small>`:''}</div>
    <button class="qty" data-a="item" data-id="${i.id}" data-k="item-${i.id}" aria-label="${esc(t('change_amount_aria',{x:name,p:amt})+(plain?'. '+plain:''))}">${bdi(amt)}</button></div>`;
}
/* the database as ingredients: no dishes inside dishes */
const asIngredient = f => f.kind!=='dish' && f.kind!=='combo';
const OILS = ['basic-canola-oil','olive-oil-tbsp','basic-butter'];
const SAUCES = ['basic-soy-sauce','basic-teriyaki','basic-tomato-sauce','basic-coconut-milk','basic-mayonnaise','tahini-prepared'];
const COMMON = ['chicken-breast-grilled-100','rice-cooked-cup','egg-1'];
const LIKE = {
  carb:['rice-cooked-cup','quinoa-cup','potato','basic-pasta','basic-rice-noodles'], protein:['chicken-breast-grilled-100','basic-ground-beef','basic-chicken-thigh','salmon-100','tofu-firm-100'],
  veg:['cucumber','tomato','israeli-salad'], fat:['basic-peanuts','almonds-handful','avocado-half','basic-canola-oil','tahini-raw-tbsp']
};
const byIds = ids => ids.map(id=>FMAP[id]).filter(Boolean);
function perText(f){
  const m = measureOf(f), x = macrosOf(f), k = weighed(m.unit) ? 100/m.per : 1/m.per;
  return t('per_'+(weighed(m.unit) ? '100_' : '')+m.unit, {p: x.protein*k<1 ? kText(x.kcal*k) : pText(x.protein*k)});
}
const pickRow = (f, a, text, like) => `<button class="pick pick--sm" data-a="${a}" data-id="${esc(f.id)}" data-k="pick-${esc(f.id)}"><span><b>${esc(foodName(f))}</b>${like?'':`<small>${perText(f)}</small>`}</span><span class="go">${text}</span></button>`;
function findHTML(q){
  q = (q||'').trim();
  if(!q) return '';
  const hits = findFoods(q).filter(asIngredient).slice(0,6);
  if(hits.length) return `<div class="list">${hits.map(f=>pickRow(f,'pickFood',t('add'))).join('')}</div>`;
  const kind = F.likeKind || 'carb';
  return `<p class="ask-line">${t('not_in')}<b>${t('closest')}</b></p><div class="fldset">${seg('like', ['carb','protein','veg','fat'].map(k=>[k,t('like_'+k)]), kind, t('kind_aria'))}</div>
    <div class="list">${byIds(LIKE[kind]).map(f=>pickRow(f,'pickLike',t('pick'),true)).join('')}</div>`;
}
function itemFrom(f){
  const m = measureOf(f), x = macrosOf(f);
  return { id:uid(), food_id:f.id, name_he:f.name_he, name_en:f.name_en, unit:m.unit, amount:m.per, base:m.per, kcal:x.kcal, protein:x.protein, carbs:x.carbs, fat:x.fat, src:'list' };
}
const yesNo = k => F.dish.est!=='list' || F.asked[k] || F.dish.items.some(i=>(k==='oil'?OILS:SAUCES).includes(i.food_id)) ? '' :
  `<div class="ing"><div><b>${t('was_'+k)}</b></div><span class="yn"><button class="qty" data-a="noted" data-v="${k}" data-k="no-${k}" aria-label="${t('was_'+k)} ${t('no')}">${t('no')}</button><button class="qty" data-a="which" data-v="${k}" data-k="yes-${k}" aria-label="${t('was_'+k)} ${t('yes')}">${t('yes')}</button></span></div>`;
function capText(){
  const d = F.dish;
  if(d.mine) return t('cap_mine');
  if(d.est==='list') return t('cap_list');
  const k = d.items.some(i=>i.fixed||i.src==='list'||i.src==='like') || d.cut ? 'cap_ai_fixed' : d.reworded ? 'cap_ai_words' : 'cap_ai';
  return t(d.photo ? k : k+'_n');
}

/* ---------------- the screens ---------------- */
const privacyLine = () => `<p class="sum__cap sum__cap--in">${t('privacy')} <button class="lnk" data-a="privacy" data-k="privacy">${t('details')}</button></p>`;
const SCREENS = {
  // no name is asked here: a photo gets one from the estimate, and a package is named before it is logged
  ways: () => ({ title:t('food_new'), left:'cancel',
    body: `<h3 class="h">${t('what_have')}</h3><div class="list">${waysHTML()}</div>` }),

  label: () => {
    const c = labelCheck();
    return { title:esc(F.name)||t('way_label'), left:'cancel', focus:'kcal',
      body: `<div class="label" role="img" aria-label="${esc(t('lab_aria'))}"><div><span>${t('lab_head')}</span><span>${t('basis_'+F.basis)}</span></div><div class="hit"><span>${t('lab_kcal')}</span><i></i></div><div class="hit"><span>${t('lab_protein')}</span><i></i></div></div>
        <div class="fldset">${seg('basis', [['g',t('basis_g')],['ml',t('basis_ml')],['unit',t('basis_unit')]], F.basis, t('basis_aria'))}</div>
        <div class="grid2 grid2--keep">${field('kcal', t('f_kcal'), F.kcal, {num:1, go:'next'})}${field('protein', t('f_protein'), F.protein, {num:1})}</div>`
        + live('check', note(c.stop || c.warn)),
      foot: btn('toAmount', t('next'), 'primary', c.stop!=null) };
  },
  amount: () => amountScreen(),

  ask: () => {
    const no = canAsk(), q = no==='quota';
    // coming back from a list keeps it one tap away
    const has = F.dish && F.dish.items.length;
    const manual = kind => has ? btn('toList', t('to_list'), kind) : btn('manual', t('fill_self'), kind);
    if(no && !F.photo){
      const like = similarDishes();
      return { title:t('dish_title'), left:'cancel',
        body: (q ? notice('clock', t('st_quota'), t('st_quota_s')) : accountNotice()) + field('name', t('what_ate'), F.name)
          + live('similar', like.length ? `<div class="fldset"><span class="fld__label">${t('similar')}</span><div class="list">${like.map(dishTileHTML).join('')}</div></div>` : ''),
        foot: manual('primary') };
    }
    const last = !no && estimatesLeft()===1, small = last ? t('last_one') : !AI.hinted ? t('first_hint') : '';
    const foot = no ? manual('primary') : (small?hint(small):'') + (F.photo || F.name.trim() ? btn('estimate', t('get_est')) : '') + (has ? link('toList', t('to_list')) : link('manual', t('fill_self')));
    if(!F.photo) return { title:t('dish_title'), left:'cancel', foot,
      body: `<button class="shot" data-a="shoot" data-k="shoot">${ic(I.camera,44,1.5)}<b>${t('shoot')}</b><small>${t('shoot_s')}</small></button>${link('gallery', t('gallery'), 'textbtn--mid')}`
        + field('name', t('or_write'), F.name, {ph:t('write_ph')}) + privacyLine() };
    return { title:t('dish_title'), left:'cancel', foot,
      body: (no ? (q ? notice('clock', t('st_quota'), t('st_quota_mid')) : accountNotice()) : '')
        + pic(PHOTO,'l') + `<div class="picbar"><span>${t('your_photo')}</span>${link('gallery', t('replace'))}</div>`
        + field('name', t('what_ate_opt'), F.name)
        + `<div class="fldset">${field('words', t('hidden_q'), F.words)}<span class="sum__cap sum__cap--in">${t('hidden_help')}</span></div>`
        + privacyLine() };
  },
  privacy: () => ({ title:t('priv_title'), left:'back',
    body:`<div class="card prose"><p>${t('priv_1')}</p><p>${t('priv_2')}</p><p>${t('priv_3')}</p><p><a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener">${t('priv_link')}</a></p></div>` }),

  wait: () => {
    const long = Date.now()-(F.sentAt||0) > 15000, words = [F.name && !F.photo ? '' : F.name, F.words].filter(Boolean).join('. ');
    return { title:bdi(flowName()), left:'back',
      body: (F.photo || words ? `<div class="card waitcard">${pic(PHOTO,'s')}<span>${bdi(words||t('your_photo'))}</span></div>` : '')
        + `<div class="wait"><span class="spin">${ic(I.spin,32,2.2)}</span><div>${t('waiting')}${live('long', long ? `<small>${t('wait_long')}</small>` : '')}</div></div>`,
      foot: btn('stop', t('stop'), 'secondary') };
  },

  list: () => {
    const d = F.dish, manual = d.est==='list', has = d.items.length>0, ed = F.edit, total = dishTotal(d), mark = dishMark(d);
    let body = F.edit && PHOTO ? pic(PHOTO,'l') : '';
    if(has || d.mine) body += sumHTML(total, capText(), { about:!!mark, edit:!manual||!!d.mine });
    if(F.prev) body += link('prev', t('prev_est'), 'textbtn--start');
    if(!manual) body += `<h3 class="h">${t('amounts_ok')}</h3>`;
    if(manual && !has) body += field('q', t('add_item'), F.q, {ph:t('search_db')})
      + live('find', F.q && F.q.trim() ? findHTML(F.q) : `<div class="list">${byIds(COMMON).map(f=>pickRow(f,'pickFood',t('add'))).join('')}</div>`);
    const extra = yesNo('oil')+yesNo('sauce');
    body += has ? `<div class="list">${d.items.map(itemRow).join('')}${extra}<button class="pick pick--sm pick--add" data-a="add" data-k="add">${ic(I.plus,20,2.2)}${t('add_item')}</button></div>` : extra ? `<div class="list">${extra}</div>` : !manual ? `<div class="list"><button class="pick pick--sm pick--add" data-a="add" data-k="add">${ic(I.plus,20,2.2)}${t('add_item')}</button></div>` : '';
    if(!manual && !(ed && !ed.eid) && SECRETS.gemini_key && navigator.onLine && estimatesLeft()>0) body += link('fixWords', t('fix_words'), 'textbtn--mid');
    if(!ed || (ed.eid && !ed.foodId)) body += switchRow(t(manual?'save_list':'save_ai'), F.save);
    if(ed && !ed.eid) body += `<button class="card row row--destructive" data-a="delDish" data-k="delDish">${t('del_dish')}</button>`;
    let foot = '';
    const ready = has || d.mine;
    if(ed && !ed.eid) foot = btn('saveDish', t('update'), 'primary', !ready);
    else {
      const m = F.part && ready ? dishPart(d, F.part) : null, to = dayName(F.date,'to');
      foot = partSeg('part', F.part, partLabel())
        + (m ? `<p class="nowline">${t('now_line',{d:to})} <b>${partText(F.part)}</b>, ${mark?t('about')+' ':''}${pText(m.protein)} · ${kText(m.kcal)}</p>` : `<p class="nowline nowline--empty">${t('now_empty',{d:to})}</p>`)
        + btn('logDish', ed ? t('update') : logText(), 'primary', !m);
    }
    return { title:nameTitle(), left: ed ? 'cancel' : 'back', body, foot, focus: manual && !has && !('ontouchstart' in window) ? 'q' : '' };
  },

  item: () => {
    const i = F.it, n = parseNum(F.itAmt), ok = n>0 && n<=5000, x = Object.assign({}, i, {amount: ok ? n : i.amount}), m = itemMacros(x), name = foodName(i);
    const rest = F.dish.items.filter(y=>y.id!==i.id), whole = dishTotal({ items:rest.concat(ok?x:[]), mine:F.dish.mine });
    const steps = weighed(i.unit) ? (i.base<60 ? [10,20,30,50] : [100,150,200,250]) : [0.5,1,2,3];
    return { title:esc(name), left:'cancel', focus:'itAmt', select:true,
      body: field('itAmt', t('how_was'), F.itAmt, {num:1, em:t('em_'+i.unit)})
        + `<div class="presets">${steps.map(v=>`<button class="btn btn--secondary" data-a="itStep" data-v="${v}" data-k="st-${v}" aria-label="${esc(amountText(v,i.unit))}">${num(v)}</button>`).join('')}</div>`
        + (i.ai && i.src!=='written' ? `<p class="sum__cap sum__cap--under">${t('ai_guess',{a:bdi(amountText(i.ai,i.unit))})}</p>` : '')
        + live('now', `<div class="sum sum--part"><span>${esc(name)}</span><b>${ok?pText(m.protein):''}</b><b>${ok?kBig(m.kcal):''}</b></div>`)
        + (F.itNew ? '' : `<button class="card row row--destructive" data-a="dropItem" data-k="dropItem">${i.ai ? t('not_in_dish',{x:esc(name)}) : t('out_list')}</button>`),
      foot: sumHTML(whole, t('whole'), {about:!!dishMark(F.dish)}) + btn('setItem', t(F.itNew?'add':'update'), 'primary', !ok) };
  },
  add: () => F.only
    ? { title:t('which_'+F.only), left:'back', body:`<div class="list">${byIds(F.only==='oil'?OILS:SAUCES).map(f=>pickRow(f,'pickFood',t('add'))).join('')}</div>` + link('addOther', t('search_db'), 'textbtn--mid') }
    : { title:t('add_item'), left:'back', focus:'q', body: field('q', t('ingredient'), F.q, {ph:t('search_db')})
        + live('find', F.q && F.q.trim() ? findHTML(F.q) : `<div class="list">${byIds(COMMON).map(f=>pickRow(f,'pickFood',t('add'))).join('')}</div>`) },
  words: () => ({ title:t('fix_words'), left:'cancel', focus:'fix',
    body: field('fix', t('words_q'), F.fix) + `<p class="sum__cap sum__cap--under">${t('words_help')}</p>`,
    foot: btn('sendFix', t('words_go'), 'primary', !(F.fix||'').trim()) }),
  mine: () => ({ title:t('mine_title'), left:'cancel', focus:'mk', select:true,
    body: `<div class="grid2 grid2--keep">${field('mk', t('f_kcal'), F.mk, {num:1, go:'next'})}${field('mp', t('f_protein'), F.mp, {num:1})}</div><p class="sum__cap sum__cap--under">${t('mine_help')}</p>`
      + (F.dish.mine && F.dish.items.length ? link('dropMine', t('mine_drop'), 'textbtn--mid') : ''),
    foot: btn('setMine', t('update'), 'primary', !(parseNum(F.mk)>=0 && parseNum(F.mp)>=0)) }),
  rename: () => ({ title:t('name_title'), left:'cancel', focus:'newName', body:field('newName', t('name_title'), F.newName), foot:btn('setName', t('update'), 'primary', !F.newName.trim()) }),

  /* only the part of a dish: a saved one before logging, or a row in the diary */
  part: () => {
    const m = F.part && F.dish && !F.pending ? dishPart(F.dish, F.part) : null, mark = F.dish && dishMark(F.dish);
    return { title:esc(F.name), left:'cancel', body:partSeg('part', F.part, partLabel()),
      foot:(m ? sumHTML(m, partText(F.part), {about:!!mark}) : '') + btn('setPart', F.edit.eid ? t('update') : logText(), 'primary', !F.part) };
  },

  stuck: () => {
    const s = F.stuck, wait = s==='offline'||s==='busy'||s==='slow', title = nameTitle();
    if(s==='arrived'){
      const m = dishTotal(F.dish);
      return { title, left:'back', body:notice('done', t('st_arrived'), t(F.photo ? 'st_arrived_s' : 'st_arrived_n',{p:pBig(m.protein), k:kBig(m.kcal)}))
        + partSeg('part', F.part, partLabel()) + switchRow(t('save_list'), F.save), foot:btn('toList', t('to_list')) };
    }
    if(wait) return { title, left:'back',
      body: notice(s==='offline'?'offline':'clock', t(s==='busy'&&F.again ? 'st_busy2' : 'st_'+s), s==='busy' && F.rate>1 ? t('st_rate_s',{a:studio()}) : t(s==='slow' ? 'st_slow_s' : 'st_'+s+(F.photo?'_s':'_n')))
        + partSeg('part', F.part, partLabel()) + switchRow(t('save_later'), F.save),
      foot: btn('logPending', t('log_wait'), 'primary', !F.part) + hint(t(s==='offline'?'log_wait_off':'log_wait_busy'))
        + (s==='offline' ? `<span class="gap"></span>${btn('manual', t('fill_self'), 'secondary')}${hint(t('fill_now'))}${link('retry', t('retry'))}`
                         : `<span class="gap"></span>${btn('retry', t('retry'), 'secondary')}${link('manual', t('fill_self'))}`) };
    if(s==='unknown') return { title:t('dish_title'), left:'back', focus:'name',
      body: notice('ask', t('st_unknown'), t('st_unknown_s')) + field('name', t('what_ate'), F.name, {ph:t('write_ph')}),
      foot: btn('retry', t('retry'), 'primary', !F.name.trim() || F.name.trim()===F.triedName) + btn('shoot', t('reshoot'), 'secondary') + link('manual', t('fill_self')) };
    const n = s==='quota' ? notice('clock', t('st_quota'), t('st_quota_mid')) : s==='account' ? accountNotice() : s==='spend' ? spendNotice() : notice('warn', t(s==='refused'?'st_refused':'st_cut'), t('st_other_s'));
    return { title, left:'back', body: n + pic(PHOTO,'l'), foot: btn('manual', t('fill_self')) + (s==='refused'||s==='cut' ? link('describe', t('in_words')) : '') };
  }
};

/* ---------------- painting ---------------- */
const flowEl = q => document.querySelector('#sheetFlow '+q);
function go(screen){ F.screen = screen; paint(true); saveDraftSoon(); }
function saveDraftSoon(){ clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 400); }
/* the whole screen. The focused control keeps the focus, and a new screen puts it where typing starts */
function paint(fresh){
  if(!F) return;
  clearInterval(waitTimer);
  const v = SCREENS[F.screen](), body = flowEl('.sheet__body'), foot = flowEl('.sheet__foot');
  const at = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : '';
  const top = body.scrollTop;
  flowEl('#flowTitle').innerHTML = v.title;
  const left = flowEl('#flowLeft'); left.textContent = t(v.left); left.dataset.a = v.left;
  body.innerHTML = v.body; foot.innerHTML = v.foot||''; foot.hidden = !v.foot;
  body.scrollTop = fresh ? 0 : top;
  if(fresh){
    const el = v.focus && flowEl(`[data-k="${v.focus}"]`);
    if(el){ el.focus({preventScroll:true}); if(v.select) el.select(); }
    else flowEl('#flowTitle').focus({preventScroll:true});
  } else if(at){ const el = flowEl(`[data-k="${CSS.escape(at)}"]`); if(el && !el.disabled) el.focus({preventScroll:true}); }
  if(F.screen==='wait') waitTimer = setInterval(()=>{
    if(!F || F.screen!=='wait') return clearInterval(waitTimer);
    if(!RUNS[F.id]){ F.screen = F.fixing ? 'list' : 'ask'; F.fixing = false; paint(true); return; }
    if(Date.now()-F.sentAt > 60000 && !F.fixing){ F.stuck = 'slow'; go('stuck'); say(t('st_slow')); return; }
    repaint();
  }, 1000);
  if(F.screen==='stuck' && fresh) say(flowEl('.notice b').textContent);
}
/* while typing, only what depends on the typing is replaced, so the field and its cursor are left alone */
function repaint(){
  const v = SCREENS[F.screen](), box = document.createElement('div');
  box.innerHTML = v.body;
  box.querySelectorAll('[data-live]').forEach(n=>{ const el = flowEl(`[data-live="${n.dataset.live}"]`); if(el && el.innerHTML!==n.innerHTML) el.innerHTML = n.innerHTML; });
  const foot = flowEl('.sheet__foot'); if(!foot.contains(document.activeElement) && foot.innerHTML!==(v.foot||'')) foot.innerHTML = v.foot||'';
}

/* ---------------- what each control does ---------------- */
const SEG = {
  basis: v => { F.basis = v; }, how: v => { F.amt.how = v; },
  apart: v => { F.amt.part = +v; }, part: v => { F.part = +v; }, like: v => { F.likeKind = v; }
};
const A = {
  cancel(){
    const sub = { item:F.itNew && F.dish.items.length ? 'add' : 'list', words:'list', mine:'list', rename:F.from };
    if(sub[F.screen]) go(sub[F.screen]); else closeSheets();
  },
  back(){
    if(F.screen==='amount') return go('label');
    if(F.screen==='privacy') return go('ask');
    if(F.screen==='add'){ F.q=''; F.only=null; return go('list'); }
    if(F.screen==='wait') return A.stop();
    if(F.screen==='stuck'){ stopRun(F.id); if(F.stuck==='arrived') F.stuck = ''; }
    go('ask');
  },
  toAmount(){ toAmount(); },
  preset(b){ F.amt.amount = b.dataset.v; paint(); },
  logAmount(){ logAmount(); },
  shoot(){ document.getElementById('camera').click(); },
  gallery(){ document.getElementById('gallery').click(); },
  privacy(){ go('privacy'); },
  settings(){ openSettings(); },
  estimate(){
    const no = canAsk();
    F.triedName = F.name.trim();
    if(!navigator.onLine) no ? go('ask') : (F.stuck = 'offline', F.again = false, go('stuck'));
    else if(no){ F.stuck = no; go('stuck'); }
    else startEstimate();
  },
  retry(){
    const was = F.stuck; stopRun(F.id);
    A.estimate();
    if(was==='offline' && !navigator.onLine) say(t('st_offline'));
  },
  describe(){ F.photo = false; PHOTO = ''; go('ask'); },
  stop(){ stopRun(F.id); const back = F.fixing ? 'list' : 'ask'; F.fixing = false; go(back); },
  /* filling by hand replaces a request that is still running */
  manual(){ stopRun(F.id); F.dish = { items:[], mine:null, est:'list', photo:!!F.photo }; F.prev = null; F.q=''; go('list'); },
  toList(){ F.stuck = ''; go('list'); },
  add(){ F.q=''; F.only=null; go('add'); },
  addOther(){ F.only=null; go('add'); },
  noted(b){ F.asked[b.dataset.v] = 'no'; paint(); saveDraftSoon(); },
  which(b){ F.only = b.dataset.v; go('add'); },
  pickFood(b){ F.it = itemFrom(FMAP[b.dataset.id]); F.itNew = true; F.itAmt = String(F.it.amount); go('item'); },
  pickLike(b){ A.pickFood(b); F.it.src = 'like'; F.it.like = F.q.trim(); paint(); },
  item(b){ F.it = Object.assign({}, F.dish.items.find(i=>i.id===b.dataset.id)); F.itNew = false; F.itAmt = String(weighedRound(F.it.amount*10)/10 || F.it.amount); go('item'); },
  itStep(b){ F.itAmt = b.dataset.v; paint(); },
  setItem(){
    const n = parseNum(F.itAmt), i = F.it; if(!(n>0)) return;
    if(i.ai) i.fixed = n!==i.ai;
    i.amount = n;
    F.dish.items = F.itNew ? F.dish.items.concat(i) : F.dish.items.map(x=>x.id===i.id ? i : x);
    F.it = null; F.q = ''; F.only = null;
    go('list'); saySum(t('whole'));
  },
  dropItem(){
    const was = F.dish.items, i = F.it, id = F.id;
    F.dish.items = was.filter(x=>x.id!==i.id);
    if(i.ai){ F.dish.cut = true; F.removed = (F.removed||[]).concat(i.name_he); }
    go('list');
    showToast(t('taken_out',{x:foodName(i)}), t('undo'), ()=>{ hideToast(); if(F && F.id===id){ F.dish.items = was; F.removed = (F.removed||[]).filter(n=>n!==i.name_he); go('list'); } });
  },
  unfix(b){ const i = F.dish.items.find(x=>x.id===b.dataset.id); i.amount = i.ai; i.fixed = false; paint(); saySum(t('whole')); saveDraftSoon(); },
  prev(){ F.dish = F.prev; F.prev = null; go('list'); saySum(t('whole')); },
  fixWords(){ F.fix = ''; go('words'); },
  sendFix(){
    const items = F.dish.items.map(i=>{ const m = itemMacros(i); return { id:i.id, name:i.name_he, amount:i.amount, unit:i.unit, kcal:m.kcal, protein_g:m.protein, fixed:!!i.fixed || i.src==='list' || i.src==='like' }; });
    if(F.edit){ fixInEdit(items); return; }
    startEstimate({ text:F.fix.trim(), items, removed:F.removed||[] });
  },
  mine(){ const m = dishTotal(F.dish); F.mk = String(m.kcal); F.mp = String(m.protein); go('mine'); },
  setMine(){ F.dish.mine = { kcal:rnd(parseNum(F.mk)), protein:rnd(parseNum(F.mp)) }; go('list'); },
  dropMine(){ F.dish.mine = null; go('list'); },
  rename(){ F.from = F.screen; F.newName = F.name; go('rename'); },
  setName(){ F.name = F.newName.trim(); go(F.from); },
  logDish(){ logDish(); },
  logPending(){ logPending(); },
  saveDish(){ saveDishFood(); },
  delDish(){ deleteDishFood(); },
  setPart(){ setPart(); }
};
/* a correction in words on a row that is already in the diary runs under its own id, not as a draft */
function fixInEdit(items){
  const id = F.id;
  F.sentAt = Date.now(); F.fixing = true;
  startRun(id, { photo:PHOTO, name:F.name, words:'', fix:{ text:F.fix.trim(), items, removed:F.removed||[] } }, (dish,err)=>{ if(F && F.id===id) tookFix(dish, err); });
  go('wait');
}

/* ---------------- saving a dish ---------------- */
function namesOf(f){
  const name = (f.name||'').trim() || t('name_none');
  return LANG==='he' ? { name_he:name, name_en:f.name_en||name } : { name_he:name, name_en:name };
}
const cleanDish = d => ({ items:d.items.map(({was,...i})=>i), mine:d.mine||null, est:d.est, photo:!!d.photo });
async function logDish(){
  if(!F.part || !(F.dish.items.length || F.dish.mine)) return;
  const f = F, n = namesOf(f), dish = cleanDish(f.dish), ed = f.edit;
  let entry, food = null, msg = t('added_part',{p:partText(f.part)}), ops = [];
  if(ed){
    await changeDayRead(f.date, ed.eid, e=>{ entry = JSON.parse(JSON.stringify(e)); });
    if(!entry) return;
    if(entry.pending) stopRun(entry.pending.id);
    delete entry.pending; delete entry.arrived;
    msg = t('updated');
  } else {
    entry = { eid:uid(), food_id:'', at:new Date().toISOString() };
    stopRun(f.id); ops = dropDraftOps(f.id);
  }
  Object.assign(entry, { name_he:n.name_he, name_en: ed && entry.name_he===n.name_he ? entry.name_en : n.name_en, dish, part:f.part });
  setDishNumbers(entry);
  const saved = FMAP[entry.food_id];
  if(saved){ food = setFoodDish(Object.assign({}, saved, { name_he:entry.name_he, name_en:entry.name_en, last_part:f.part }), dish); }
  else if(f.save){ food = newDishFood(entry.name_he, entry.name_en, dish, f.part); entry.food_id = food.id; if(!ed) msg = t('added_saved'); }
  await finish(f.date, entry, food, ops, msg);
}
async function logPending(){
  if(!F.part) return;
  const f = F, n = namesOf(f), now = Date.now(), slow = f.stuck==='slow' && !!RUNS[f.id];
  DRAFTS.list = DRAFTS.list.filter(d=>d.id!==f.id);
  const entry = Object.assign({ eid:uid(), food_id:'', kcal:0, protein:0, carbs:0, fat:0, qty:1, part:f.part, at:new Date().toISOString() }, n, { pending:{
    id:f.id, why: slow ? 'run' : f.stuck==='offline' ? 'offline' : 'busy', since:now, sent: slow ? now : 0, save:f.save, words:f.words||'', photo:!!f.photo, unnamed:!(f.name||'').trim(),
    // the first retry after a refusal comes in a minute. A request that ran without an answer counts as a try
    tries: f.ran ? 1 : 0, steps: f.stuck==='busy' ? 1 : 0, rate: f.rate||0, next: f.stuck==='busy' ? now + (f.after||BUSY_STEPS[0]) : 0 } });
  await finish(f.date, entry, null, [['meta', DRAFTS]], t('logged_wait'));
  queueTick();
}
/* a row in the diary, opened as its list. A dish without numbers opens as a list to fill by hand */
function openEntryDish(date, eid){
  changeDayRead(date, eid, e=>{
    const p = e.pending, photoId = (p && p.photo && p.id) || (e.arrived && e.arrived.id);
    showFlow(freshFlow({ date, name:p && p.unnamed ? '' : foodName(e), name_en:e.name_en, screen:'list', part:e.part, photo:p ? !!p.photo : !!e.dish.photo, edit:{ eid, foodId:FMAP[e.food_id] ? e.food_id : '' }, save:!!(p && p.save),
      dish: p ? { items:[], mine:null, est:'list', photo:!!p.photo } : JSON.parse(JSON.stringify(e.dish)) }), photoId||'none');
  });
}
function openEntryPart(date, eid){
  changeDayRead(date, eid, e=>showFlow(freshFlow({ date, name:foodName(e), screen:'part', part:e.part, photo: e.pending ? !!e.pending.photo : !!(e.dish && e.dish.photo), pending:!!e.pending, dish:e.dish, edit:{eid} }), 'none'));
}
function openPart(id){
  const f = FMAP[id];
  if(searching) exitSearch();
  showFlow(freshFlow({ name:foodName(f), screen:'part', part:f.last_part||1, dish:f.dish, edit:{food:id} }));
}
function openDishFood(id){
  const f = FMAP[id];
  showFlow(freshFlow({ name:foodName(f), name_en:f.name_en, screen:'list', dish:JSON.parse(JSON.stringify(f.dish)), edit:{food:id} }));
}
async function setPart(){
  const f = F, ed = f.edit;
  if(ed.food){                                  // a saved dish: log it in the chosen part
    const x = FMAP[ed.food], entry = { eid:uid(), food_id:x.id, name_he:x.name_he, name_en:x.name_en, part:f.part, dish:JSON.parse(JSON.stringify(x.dish)), at:new Date().toISOString() };
    setDishNumbers(entry);
    return finish(f.date, entry, Object.assign({}, x, { last_part:f.part, use_count:(x.use_count||0)+1, last_used:Date.now() }), [], [t('added')+' · '+foodName(x), partText(f.part)]);
  }
  let entry; await changeDayRead(f.date, ed.eid, e=>{ entry = JSON.parse(JSON.stringify(e)); });
  if(!entry) return;
  entry.part = f.part;
  if(!entry.pending) setDishNumbers(entry);
  const x = FMAP[entry.food_id];
  await finish(f.date, entry, x && x.kind==='dish' ? Object.assign({}, x, {last_part:f.part}) : null, [], t('updated'));
}
async function saveDishFood(){
  const f = FMAP[F.edit.food], n = namesOf(F), was = JSON.parse(JSON.stringify(f));
  const next = setFoodDish(Object.assign({}, f, { name_he:n.name_he, name_en: n.name_he===f.name_he ? f.name_en : n.name_en }), cleanDish(F.dish));
  await swapFood(next, was, t('updated'));
}
const deleteDishFood = () => swapFood(null, FMAP[F.edit.food], t('dish_gone'));
async function swapFood(next, was, msg){
  const set = async (f, id) => { await commit([f ? ['foods', f] : ['foods', null, id]]); FOODS = FOODS.filter(x=>x.id!==id).concat(f||[]); rebuildFmap(); };
  try{ await set(next, was.id); }catch(err){ notSaved(err); return; }
  doneFlow(''); offerUndo(msg, ()=>set(was, was.id), ()=>set(next, was.id));
}

/* ---------------- above the rings: what arrived, what failed, what was left in the middle ---------------- */
/* why it failed, when that is something to fix */
function failedText(p){
  if(!KEY_CAUSES.includes(p.cause)) return t(p.photo ? 'failed_s' : 'failed_n');
  const go = p.cause==='spend' ? studio() : `<button class="lnk" data-n="settings">${t('to_settings')}</button>`;
  return [t('why_'+p.cause), p.photo ? t('photo_kept') : '', go].filter(Boolean).join(' ');
}
function renderNotices(){
  const wrap = document.getElementById('notices'); if(!wrap) return;
  const all = watched(), got = all.filter(w=>w.arrived), lost = all.filter(w=>w.pending && w.pending.failed);
  const nums = w => ({ p:pBig(w.protein), k:kBig(w.kcal) });
  const act = (n, w, text, cls='btn btn--secondary') => `<button class="${cls}" data-n="${n}" data-date="${w.date||''}" data-eid="${esc(w.eid||w.id)}">${text}</button>`;
  const html = [];
  if(got.length===1){
    const w = got[0];
    html.push(notice('done', t(isHigh(w) ? 'arrived_high' : 'arrived_one',{x:bdi(foodName(w))}), t('arrived_s',Object.assign({d:dayName(w.date,'in'),a:partText(w.part)},nums(w))) + (isHigh(w) ? '. '+t('check_high') : ''),
      `<div class="actions">${act('check',w,t('check_amounts'))}${act('ok',w,t('ok'))}</div>`));
  } else if(got.length) html.push(`<div class="notice"><div class="notice__top">${ic(I.done)}<div><b>${t('arrived_many',{n:got.length})}</b></div></div>${got.map(w=>
      `<div class="notice__row"><div>${bdi(foodName(w))}<p>${t('arrived_row',Object.assign({d:dayName(w.date,'in')},nums(w)))}${isHigh(w) ? ', '+t('row_high') : ''}</p></div>${act('check',w,t('check_amounts'),'textbtn')}</div>`).join('')}<div class="actions"><button class="btn btn--secondary" data-n="okAll">${t('ok')}</button></div></div>`);
  for(const w of lost) html.push(`<div class="notice"><div class="notice__top"><div><b>${t('failed_one',{x:bdi(foodName(w))})}</b><p>${failedText(w.pending)}</p></div>${w.pending.photo?`<img class="pic pic--s" data-photo="${esc(w.id)}" alt="${esc(t('your_photo'))}">`:''}</div>
      <div class="actions">${CAN_RETRY.includes(w.pending.cause) ? act('retry',w,t('retry')) : ''}${act('fill',w,t('fill_items'))}${act('del',w,t('del_entry'),'textbtn btn--danger')}</div></div>`);
  // one draft at a time, the newest, so the rings stay in sight
  for(const d of DRAFTS.list.filter(x=>!F || F.id!==x.id).slice(-1)) html.push(notice('pen', t('draft_q',{x:bdi((d.name||'').trim()||t(d.screen==='label'||d.screen==='amount' ? 'way_label' : 'dish_title'))}), t('draft_s'),
      `<div class="actions">${act('cont',d,t('cont'))}${act('drop',d,t('del'),'textbtn btn--danger')}</div>`));
  const next = html.join('');
  if(wrap.dataset.html===next) return;          // left alone, so a button under the finger never moves
  wrap.dataset.html = next; wrap.innerHTML = next;
  wrap.querySelectorAll('[data-photo]').forEach(async img=>{ img.src = await getPhoto(img.dataset.photo).catch(()=>'') || ''; });
}
async function acknowledge(list){
  for(const w of list) await changeDay(w.date, day=>{ const e = day.entries.find(x=>x.eid===w.eid); if(!e) return false; delete e.arrived; return [['meta', null, photoKey(w.id)]]; }).catch(notSaved);
  renderDay();
}
const N = {
  check:(d,e)=>openEntryDish(d,e), fill:(d,e)=>openEntryDish(d,e),
  ok:(d,e)=>acknowledge(watched().filter(w=>w.eid===e)), okAll:()=>acknowledge(watched().filter(w=>w.arrived)),
  retry:(d,e)=>requeue(watched().filter(w=>w.eid===e)), settings:()=>openSettings(),
  async del(date, eid){
    let entry; await changeDayRead(date, eid, e=>{ entry = e; }); if(!entry) return;
    try{ await dropEntry(date, eid); }catch(err){ notSaved(err); return; }
    renderDay();
    offerUndo(t('removed')+' · '+foodName(entry), ()=>addEntry(date, entry).then(()=>relearn(entry.food_id)), ()=>dropEntry(date, eid));
  },
  cont(d, id){
    const x = DRAFTS.list.find(y=>y.id===id); if(!x) return;
    const f = JSON.parse(JSON.stringify(x));
    // a step inside the list was not finished, so the list itself opens. A request that is gone goes back to its question
    if(['item','add','words','mine'].includes(f.screen) || (f.screen==='ask' && f.dish && f.dish.items.length)) f.screen = 'list';
    if(f.screen==='rename') f.screen = f.from;
    if(f.screen==='privacy' || (f.screen==='wait' && !RUNS[f.id])) f.screen = f.fixing ? 'list' : 'ask';
    if(f.screen==='stuck' && f.stuck==='slow' && !RUNS[f.id]) f.screen = 'ask';
    showFlow(f);
  },
  async drop(d, id){
    const was = DRAFTS.list; stopRun(id);
    const set = async list => { DRAFTS.list = list; await idbPut('meta', DRAFTS); renderNotices(); };
    await set(was.filter(x=>x.id!==id)).catch(notSaved);
    offerUndo(t('draft_gone'), ()=>set(was), ()=>set(was.filter(x=>x.id!==id)));
  }
};

/* ---------------- wiring ---------------- */
async function tookPhoto(file){
  if(!file || !F) return;
  const f = F;
  let data;
  try{ data = await fileToResizedJpeg(file); await idbPut('meta', { key:photoKey(f.id), data }); }
  catch(e){ console.warn('photo', e); showToast(t('bad_photo')); return; }
  if(F!==f) return;
  // a new photo goes straight to the estimate. One that replaces another waits, next to what was written about it
  const send = (!f.photo || f.screen==='stuck') && !canAsk();
  PHOTO = data; f.photo = true; f.stuck = ''; f.dish = f.prev = null;
  if(send) A.estimate(); else go('ask');
}
function wireFlow(){
  const el = document.getElementById('sheetFlow');
  el.addEventListener('click', e=>{
    if(!F) return;
    const way = e.target.closest('[data-way]');
    if(way){ go(way.dataset.way); return; }
    const dish = e.target.closest('.tile--dish');           // a similar dish, offered when there is no estimate
    if(dish){ const id = dish.dataset.id; if(e.target.closest('[data-part]')) openPart(id); else { closeSheets(); logFood(id); } return; }
    const b = e.target.closest('[data-a]'); if(!b || b.disabled) return;
    if(b.dataset.a==='seg') choose(b); else A[b.dataset.a](b);
  });
  function choose(b){
    const name = b.dataset.seg;
    SEG[name](b.dataset.v); paint(); saveDraftSoon();
    if(name==='apart' && !(parseNum(F.amt.pack)>0)){ const p = flowEl('[data-k="pack"]'); if(p) p.focus(); return; }   // the part needs the weight
    if(name==='apart'){ const r = amountNow(); if(r) say(`${t('p_g',{n:rnd(r.protein)})}, ${t('big_k',{n:rnd(r.kcal)})}`); }
    if(name==='part' && F.dish && !F.pending && (F.dish.items.length||F.dish.mine)){ const m = dishPart(F.dish, F.part); say(`${partText(F.part)}, ${t('p_g',{n:m.protein})}, ${t('big_k',{n:m.kcal})}`); }
  }
  el.addEventListener('input', e=>{
    const k = e.target.dataset.f; if(!F || !k) return;
    const v = e.target.type==='checkbox' ? e.target.checked : e.target.value;
    if(['pack','amount','count','packUnits'].includes(k)) F.amt[k] = v; else F[k] = v;
    if(k==='name') F.typed = true;
    repaint(); saveDraftSoon();
  });
  el.addEventListener('keydown', e=>{
    if(!F) return;
    if(e.key==='Enter' && e.target.matches('input[type=text]') && !e.isComposing){
      e.preventDefault();
      const inputs = [...el.querySelectorAll('.sheet__body input[type=text]')], next = inputs[inputs.indexOf(e.target)+1];
      const main = el.querySelector('.sheet__foot .btn--primary');
      if(next && !next.value) next.focus(); else if(main && !main.disabled) main.click(); else e.target.blur();
      return;
    }
    const b = e.target.closest('[role=radio]'); if(!b) return;
    const rtl = document.documentElement.dir==='rtl';
    const step = { ArrowDown:1, ArrowUp:-1, ArrowRight:rtl?-1:1, ArrowLeft:rtl?1:-1 }[e.key]; if(!step) return;
    e.preventDefault();
    const all = [...b.parentNode.children], to = all[(all.indexOf(b)+step+all.length)%all.length], key = to.dataset.k;
    choose(to);
    const now = flowEl(`[data-k="${key}"]`); if(now && document.activeElement.dataset.k!=='pack') now.focus();
  });
  for(const id of ['camera','gallery']) document.getElementById(id).addEventListener('change', e=>{ tookPhoto(e.target.files[0]); e.target.value=''; });
  document.getElementById('notices').addEventListener('click', e=>{ const b = e.target.closest('[data-n]'); if(b) N[b.dataset.n](b.dataset.date, b.dataset.eid); });
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden) saveDraft(); });
}
