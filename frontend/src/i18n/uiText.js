import { TOPIC_TEXT } from './uiTextTopics.js';

// One line per text: English | Hindi | Marathi | Gujarati.
// Status: translations need review by a native speaker and a doctor.
const COMMON_TEXT = `
Symptom education cards | लक्षणों की जानकारी वाले कार्ड | लक्षणांची माहिती देणारी कार्डे | લક્ષણોની માહિતી આપતાં કાર્ડ
Pick a card, read it, and prepare notes for your doctor | एक कार्ड चुनें, पढ़ें और डॉक्टर के लिए नोट्स बनाएं | एक कार्ड निवडा, वाचा आणि डॉक्टरांसाठी नोंदी तयार करा | એક કાર્ડ પસંદ કરો, વાંચો અને ડૉક્ટર માટે નોંધ તૈયાર કરો
Ask Health2App AI | Health2App AI से पूछें | Health2App AI ला विचारा | Health2App AI ને પૂછો
Back to Categories | सभी विषयों पर वापस | सर्व विषयांकडे परत | બધા વિષયો પર પાછા
Health topic | स्वास्थ्य विषय | आरोग्य विषय | આરોગ્ય વિષય
This health topic does not exist or has moved. | यह स्वास्थ्य विषय मौजूद नहीं है या कहीं और चला गया है। | हा आरोग्य विषय उपलब्ध नाही किंवा हलवला आहे. | આ આરોગ્ય વિષય ઉપલબ્ધ નથી અથવા ખસેડાયો છે.
Topics: | विषय: | विषय: | વિષયો:
Tell me about {x} | मुझे इसके बारे में बताएं: {x} | मला याबद्दल सांगा: {x} | મને આ વિશે જણાવો: {x}
Just now | अभी | आत्ताच | હમણાં જ
Health2App™ — Health Education Summary | Health2App™ — स्वास्थ्य शिक्षा सारांश | Health2App™ — आरोग्य शिक्षण सारांश | Health2App™ — આરોગ્ય શિક્ષણ સારાંશ
Copy text | टेक्स्ट कॉपी करें | मजकूर कॉपी करा | લખાણ કૉપિ કરો
Copy | कॉपी करें | कॉपी करा | કૉપિ કરો
Sources & References ( | स्रोत और संदर्भ ( | स्रोत आणि संदर्भ ( | સ્ત્રોત અને સંદર્ભ (
Reference | संदर्भ | संदर्भ | સંદર્ભ
Browse health topics | स्वास्थ्य विषय देखें | आरोग्य विषय पाहा | આરોગ્ય વિષયો જુઓ
Try Again | फिर कोशिश करें | पुन्हा प्रयत्न करा | ફરી પ્રયાસ કરો
Share on WhatsApp | WhatsApp पर भेजें | WhatsApp वर पाठवा | WhatsApp પર મોકલો
Saved to Library | लाइब्रेरी में सहेजा गया | लायब्ररीत जतन केले | લાઇબ્રેરીમાં સાચવ્યું
Save to Library | लाइब्रेरी में सहेजें | लायब्ररीत जतन करा | લાઇબ્રેરીમાં સાચવો
Understand a symptom | लक्षण समझें | लक्षण समजून घ्या | લક્ષણ સમજો
Understand a report | रिपोर्ट समझें | रिपोर्ट समजून घ्या | રિપોર્ટ સમજો
Explain a medical term | मेडिकल शब्द समझाएं | वैद्यकीय शब्द समजावा | તબીબી શબ્દ સમજાવો
General health topic | सामान्य स्वास्थ्य विषय | सामान्य आरोग्य विषय | સામાન્ય આરોગ્ય વિષય
What are common causes of | इसके सामान्य कारण क्या हैं: | याची सामान्य कारणे काय आहेत: | આના સામાન્ય કારણો શું છે:
Please explain this medical term in simple language: | यह मेडिकल शब्द आसान भाषा में समझाएं: | हा वैद्यकीय शब्द सोप्या भाषेत समजावा: | આ તબીબી શબ્દ સરળ ભાષામાં સમજાવો:
Please explain this health topic: | यह स्वास्थ्य विषय समझाएं: | हा आरोग्य विषय समजावा: | આ આરોગ્ય વિષય સમજાવો:
Please explain this attached report ({x}). | कृपया यह रिपोर्ट समझाएं ({x})। | कृपया ही रिपोर्ट समजावा ({x}). | કૃપા કરીને આ રિપોર્ટ સમજાવો ({x}).
Remove attachment | फ़ाइल हटाएं | फाइल काढा | ફાઇલ દૂર કરો
Upload medical report or image | मेडिकल रिपोर्ट या फोटो अपलोड करें | वैद्यकीय रिपोर्ट किंवा फोटो अपलोड करा | તબીબી રિપોર્ટ અથવા ફોટો અપલોડ કરો
Listening... Click to stop | सुन रहे हैं... रोकने के लिए क्लिक करें | ऐकत आहे... थांबवण्यासाठी क्लिक करा | સાંભળી રહ્યા છીએ... રોકવા ક્લિક કરો
Voice search / speak query | बोलकर पूछें | बोलून विचारा | બોલીને પૂછો
Listening... Speak now... | सुन रहे हैं... अब बोलें... | ऐकत आहे... आता बोला... | સાંભળી રહ્યા છીએ... હવે બોલો...
Send message | संदेश भेजें | संदेश पाठवा | સંદેશ મોકલો
Scan Prescription / Medical Document | पर्ची या मेडिकल दस्तावेज़ स्कैन करें | प्रिस्क्रिप्शन किंवा वैद्यकीय कागद स्कॅन करा | પ્રિસ્ક્રિપ્શન અથવા તબીબી દસ્તાવેજ સ્કેન કરો
Close camera | कैमरा बंद करें | कॅमेरा बंद करा | કૅમેરા બંધ કરો
Align prescription or report in frame | पर्ची या रिपोर्ट को फ्रेम में रखें | प्रिस्क्रिप्शन किंवा रिपोर्ट चौकटीत ठेवा | પ્રિસ્ક્રિપ્શન અથવા રિપોર્ટ ફ્રેમમાં રાખો
Cancel | रद्द करें | रद्द करा | રદ કરો
Capture Photo | फोटो लें | फोटो घ्या | ફોટો લો
Open file chooser | फ़ाइल चुनें | फाइल निवडा | ફાઇલ પસંદ કરો
Share on WhatsApp — Preview | WhatsApp पर भेजें — पहले देखें | WhatsApp वर पाठवा — आधी पाहा | WhatsApp પર મોકલો — પહેલાં જુઓ
Close preview | बंद करें | बंद करा | બંધ કરો
Review or edit the summary below before sharing. WhatsApp is not an emergency service. | भेजने से पहले नीचे का सारांश पढ़ें या बदलें। WhatsApp आपातकालीन सेवा नहीं है। | पाठवण्यापूर्वी खालील सारांश वाचा किंवा बदला. WhatsApp ही आपत्कालीन सेवा नाही. | મોકલતા પહેલાં નીચેનો સારાંશ વાંચો અથવા બદલો. WhatsApp ઇમરજન્સી સેવા નથી.
Share via Device | फोन से शेयर करें | फोनमधून शेअर करा | ફોનથી શેર કરો
Clear conversation | चैट साफ़ करें | चॅट साफ करा | ચેટ સાફ કરો
Close Chatboard | चैट बंद करें | चॅट बंद करा | ચેટ બંધ કરો
Close chatboard | चैट बंद करें | चॅट बंद करा | ચેટ બંધ કરો
Close chat | चैट बंद करें | चॅट बंद करा | ચેટ બંધ કરો
Minimize Chatboard | चैट छोटा करें | चॅट लहान करा | ચેટ નાની કરો
Minimize chat | चैट छोटा करें | चॅट लहान करा | ચેટ નાની કરો
Open Health AI Chatbot | AI चैट खोलें | AI चॅट उघडा | AI ચેટ ખોલો
Open Health2App Assistant | Health2App सहायक खोलें | Health2App सहाय्यक उघडा | Health2App સહાયક ખોલો
Active Topic: | चुना हुआ विषय: | निवडलेला विषय: | પસંદ કરેલો વિષય:
Contextual Mode | विषय के अनुसार | विषयानुसार | વિષય મુજબ
Home | होम | होम | હોમ
Anatomy illustration | शरीर का चित्र | शरीराचे चित्र | શરીરનું ચિત્ર
Health2App™ Help Center | Health2App™ सहायता | Health2App™ मदत | Health2App™ મદદ
Close help menu | सहायता बंद करें | मदत बंद करा | મદદ બંધ કરો
Search Health Information | स्वास्थ्य जानकारी खोजें | आरोग्य माहिती शोधा | આરોગ્ય માહિતી શોધો
View Health Library | स्वास्थ्य लाइब्रेरी देखें | आरोग्य लायब्ररी पाहा | આરોગ્ય લાઇબ્રેરી જુઓ
Account & Sign In | खाता और साइन इन | खाते आणि साइन इन | ખાતું અને સાઇન ઇન
Technical Help ( | तकनीकी सहायता ( | तांत्रिक मदत ( | ટેકનિકલ મદદ (
Not an emergency or medical consultation service. | यह आपातकालीन या डॉक्टरी परामर्श सेवा नहीं है। | ही आपत्कालीन किंवा वैद्यकीय सल्ला सेवा नाही. | આ ઇમરજન્સી કે તબીબી સલાહ સેવા નથી.
Help and support | सहायता | मदत | મદદ
Support | सहायता | मदत | મદદ
Health Library | स्वास्थ्य लाइब्रेरी | आरोग्य लायब्ररी | આરોગ્ય લાઇબ્રેરી
Health2App™ Health Library | Health2App™ स्वास्थ्य लाइब्रेरी | Health2App™ आरोग्य लायब्ररी | Health2App™ આરોગ્ય લાઇબ્રેરી
Browse | देखें | पाहा | જુઓ
health topics | स्वास्थ्य विषय | आरोग्य विषय | આરોગ્ય વિષયો
Close Health Library | लाइब्रेरी बंद करें | लायब्ररी बंद करा | લાઇબ્રેરી બંધ કરો
Search health topics (e.g. Symptoms, Medicines, Lab Tests, NRI Health)... | स्वास्थ्य विषय खोजें (जैसे लक्षण, दवाएं, जांच)... | आरोग्य विषय शोधा (उदा. लक्षणे, औषधे, तपासण्या)... | આરોગ્ય વિષયો શોધો (જેમ કે લક્ષણો, દવાઓ, તપાસ)...
Search by topic, symptom, or summary... | विषय, लक्षण या सारांश खोजें... | विषय, लक्षण किंवा सारांश शोधा... | વિષય, લક્ષણ અથવા સારાંશ શોધો...
Save an AI answer from the chat to keep it here. | यहां रखने के लिए चैट से कोई AI जवाब सहेजें। | येथे ठेवण्यासाठी चॅटमधील AI उत्तर जतन करा. | અહીં રાખવા માટે ચેટમાંથી AI જવાબ સાચવો.
View | देखें | पाहा | જુઓ
Print or save as PDF | प्रिंट करें या PDF सहेजें | प्रिंट करा किंवा PDF जतन करा | પ્રિન્ટ કરો અથવા PDF સાચવો
Share | शेयर करें | शेअर करा | શેર કરો
Delete | हटाएं | हटवा | કાઢી નાખો
No past chats | कोई पुरानी चैट नहीं | मागील चॅट नाहीत | કોઈ જૂની ચેટ નથી
Chats appear here if you keep chat saving turned on in Profile. | प्रोफाइल में चैट सहेजना चालू रखने पर चैट यहां दिखती हैं। | प्रोफाइलमध्ये चॅट जतन करणे सुरू ठेवल्यास चॅट येथे दिसतात. | પ્રોફાઇલમાં ચેટ સાચવવાનું ચાલુ રાખો તો ચેટ અહીં દેખાય છે.
My Symptoms | मेरे लक्षण | माझी लक्षणे | મારા લક્ષણો
Open | खोलें | उघडा | ખોલો
Rename conversation | चैट का नाम बदलें | चॅटचे नाव बदला | ચેટનું નામ બદલો
Delete conversation | चैट हटाएं | चॅट हटवा | ચેટ કાઢી નાખો
Health2App™ saved educational summary | Health2App™ सहेजा गया शैक्षिक सारांश | Health2App™ जतन केलेला शैक्षणिक सारांश | Health2App™ સાચવેલો શૈક્ષણિક સારાંશ
Close | बंद करें | बंद करा | બંધ કરો
Sources listed by the AI: | AI के बताए स्रोत: | AI ने दिलेले स्रोत: | AI એ આપેલા સ્ત્રોત:
Print / PDF | प्रिंट / PDF | प्रिंट / PDF | પ્રિન્ટ / PDF
Draft for legal review. Not yet final. Last updated | कानूनी समीक्षा के लिए मसौदा। अभी अंतिम नहीं। अंतिम अपडेट | कायदेशीर तपासणीसाठी मसुदा. अद्याप अंतिम नाही. शेवटचा बदल | કાનૂની સમીક્ષા માટેનો મુસદ્દો. હજી અંતિમ નથી. છેલ્લો ફેરફાર
Still to be confirmed before this is final | अंतिम होने से पहले इनकी पुष्टि बाकी है | अंतिम होण्यापूर्वी याची खात्री बाकी आहे | અંતિમ થતાં પહેલાં આની પુષ્ટિ બાકી છે
This policy is available in English for now. A translation will follow legal review. | यह नीति अभी केवल अंग्रेज़ी में है। कानूनी समीक्षा के बाद अनुवाद दिया जाएगा। | हे धोरण सध्या फक्त इंग्रजीत आहे. कायदेशीर तपासणीनंतर भाषांतर दिले जाईल. | આ નીતિ હાલ ફક્ત અંગ્રેજીમાં છે. કાનૂની સમીક્ષા પછી અનુવાદ આપવામાં આવશે.
Policies | नीतियां | धोरणे | નીતિઓ
Plain-language drafts, awaiting legal review. | आसान भाषा में मसौदे, कानूनी समीक्षा बाकी है। | सोप्या भाषेतील मसुदे, कायदेशीर तपासणी बाकी आहे. | સરળ ભાષામાં મુસદ્દા, કાનૂની સમીક્ષા બાકી છે.
About the Medical Editor | मेडिकल एडिटर के बारे में | मेडिकल एडिटरबद्दल | મેડિકલ એડિટર વિશે
Medical Editor: | मेडिकल एडिटर: | मेडिकल एडिटर: | મેડિકલ એડિટર:
Awaiting verification | सत्यापन बाकी है | पडताळणी बाकी आहे | ચકાસણી બાકી છે
Details appear here only after the supporting documents are checked. | दस्तावेज़ों की जांच के बाद ही जानकारी यहां दिखाई जाएगी। | कागदपत्रे तपासल्यानंतरच माहिती येथे दिसेल. | દસ્તાવેજો તપાસ્યા પછી જ માહિતી અહીં દેખાશે.
What the role covers | इस भूमिका में क्या शामिल है | या भूमिकेत काय येते | આ ભૂમિકામાં શું આવે છે
The Medical Editor guides educational health content. A page is described as medically reviewed only when a review is recorded with a date. | मेडिकल एडिटर स्वास्थ्य शिक्षा सामग्री का मार्गदर्शन करते हैं। किसी पेज को चिकित्सकीय रूप से समीक्षित तभी कहा जाता है जब समीक्षा तारीख के साथ दर्ज हो। | मेडिकल एडिटर आरोग्य शिक्षण मजकुराला मार्गदर्शन करतात. तारखेसह तपासणी नोंदवली असेल तरच पान वैद्यकीयदृष्ट्या तपासलेले म्हटले जाते. | મેડિકલ એડિટર આરોગ્ય શિક્ષણ સામગ્રીનું માર્ગદર્શન કરે છે. તારીખ સાથે સમીક્ષા નોંધાય ત્યારે જ પેજને તબીબી રીતે સમીક્ષિત કહેવાય છે.
AI-generated answers are not individually reviewed. Health2App does not offer personal consultations, second opinions or prescriptions. | AI के हर जवाब की अलग से समीक्षा नहीं होती। Health2App निजी परामर्श, दूसरी राय या दवा की पर्ची नहीं देता। | AI च्या प्रत्येक उत्तराची स्वतंत्र तपासणी होत नाही. Health2App वैयक्तिक सल्ला, दुसरे मत किंवा प्रिस्क्रिप्शन देत नाही. | AI ના દરેક જવાબની અલગથી સમીક્ષા થતી નથી. Health2App વ્યક્તિગત સલાહ, બીજો અભિપ્રાય કે પ્રિસ્ક્રિપ્શન આપતું નથી.
Read the Editorial Policy | संपादकीय नीति पढ़ें | संपादकीय धोरण वाचा | સંપાદકીય નીતિ વાંચો
Page not found | पेज नहीं मिला | पान सापडले नाही | પેજ મળ્યું નથી
This page does not exist or has moved. | यह पेज मौजूद नहीं है या कहीं और चला गया है। | हे पान उपलब्ध नाही किंवा हलवले आहे. | આ પેજ ઉપલબ્ધ નથી અથવા ખસેડાયું છે.
Go to the homepage | होमपेज पर जाएं | मुख्यपृष्ठावर जा | હોમપેજ પર જાઓ
Privacy Policy | गोपनीयता नीति | गोपनीयता धोरण | ગોપનીયતા નીતિ
What we collect, why, who processes it and how you can control it. | हम क्या जानकारी लेते हैं, क्यों, कौन उसे संभालता है और आप उसे कैसे नियंत्रित कर सकते हैं। | आम्ही कोणती माहिती घेतो, का, कोण हाताळते आणि तुम्ही ती कशी नियंत्रित करू शकता. | અમે કઈ માહિતી લઈએ છીએ, કેમ, કોણ સંભાળે છે અને તમે તેને કેવી રીતે નિયંત્રિત કરી શકો.
Consent Notice | सहमति सूचना | संमती सूचना | સંમતિ સૂચના
The notice linked to the consent screen shown before AI search. | AI खोज से पहले दिखने वाली सहमति स्क्रीन की सूचना। | AI शोधापूर्वी दिसणाऱ्या संमती स्क्रीनची सूचना. | AI શોધ પહેલાં દેખાતી સંમતિ સ્ક્રીનની સૂચના.
Terms of Use | उपयोग की शर्तें | वापराच्या अटी | ઉપયોગની શરતો
The rules for using Health2App. | Health2App इस्तेमाल करने के नियम। | Health2App वापरण्याचे नियम. | Health2App વાપરવાના નિયમો.
Medical Disclaimer | चिकित्सा अस्वीकरण | वैद्यकीय अस्वीकरण | તબીબી અસ્વીકરણ
What Health2App can and cannot do for your health. | Health2App आपकी सेहत के लिए क्या कर सकता है और क्या नहीं। | Health2App तुमच्या आरोग्यासाठी काय करू शकते आणि काय नाही. | Health2App તમારા આરોગ્ય માટે શું કરી શકે અને શું નહીં.
AI Transparency and Safety Policy | AI पारदर्शिता और सुरक्षा नीति | AI पारदर्शकता आणि सुरक्षा धोरण | AI પારદર્શિતા અને સલામતી નીતિ
How AI is used, what it must not do and where it can go wrong. | AI का इस्तेमाल कैसे होता है, उसे क्या नहीं करना चाहिए और कहां गलती हो सकती है। | AI कसे वापरले जाते, त्याने काय करू नये आणि कुठे चूक होऊ शकते. | AI કેવી રીતે વપરાય છે, તેણે શું ન કરવું અને ક્યાં ભૂલ થઈ શકે.
Medical Editorial Policy | चिकित्सा संपादकीय नीति | वैद्यकीय संपादकीय धोरण | તબીબી સંપાદકીય નીતિ
How health content is written, reviewed and corrected. | स्वास्थ्य सामग्री कैसे लिखी, जांची और सुधारी जाती है। | आरोग्य मजकूर कसा लिहिला, तपासला आणि दुरुस्त केला जातो. | આરોગ્ય સામગ્રી કેવી રીતે લખાય, તપાસાય અને સુધારાય છે.
Data Retention and Deletion Policy | डेटा रखने और हटाने की नीति | डेटा ठेवणे आणि हटवण्याचे धोरण | ડેટા રાખવા અને કાઢવાની નીતિ
How long information is kept and how to delete it. | जानकारी कितने समय रखी जाती है और उसे कैसे हटाएं। | माहिती किती काळ ठेवली जाते आणि ती कशी हटवावी. | માહિતી કેટલો સમય રખાય છે અને તેને કેવી રીતે કાઢવી.
Personal Data Rights | निजी डेटा के अधिकार | वैयक्तिक डेटाचे हक्क | વ્યક્તિગત ડેટાના અધિકારો
Your rights over your personal data and how to use them. | आपके निजी डेटा पर आपके अधिकार और उनका इस्तेमाल कैसे करें। | तुमच्या वैयक्तिक डेटावरील हक्क आणि ते कसे वापरावेत. | તમારા વ્યક્તિગત ડેટા પરના અધિકારો અને તેનો ઉપયોગ કેવી રીતે કરવો.
Children’s Privacy Policy | बच्चों की गोपनीयता नीति | मुलांचे गोपनीयता धोरण | બાળકોની ગોપનીયતા નીતિ
How we handle use by people under 18. | 18 वर्ष से कम उम्र के लोगों के इस्तेमाल से जुड़े नियम। | 18 वर्षांखालील व्यक्तींच्या वापराबाबतचे नियम. | 18 વર્ષથી ઓછી ઉંમરના લોકોના ઉપયોગ અંગેના નિયમો.
Grievance Redressal | शिकायत निवारण | तक्रार निवारण | ફરિયાદ નિવારણ
How to raise a concern about privacy, content or AI answers. | गोपनीयता, सामग्री या AI के जवाबों की शिकायत कैसे करें। | गोपनीयता, मजकूर किंवा AI उत्तरांबद्दल तक्रार कशी करावी. | ગોપનીયતા, સામગ્રી અથવા AI જવાબો વિશે ફરિયાદ કેવી રીતે કરવી.
Cookie and Tracking Policy | कुकी और ट्रैकिंग नीति | कुकी आणि ट्रॅकिंग धोरण | કૂકી અને ટ્રેકિંગ નીતિ
What is stored in your browser and why. | आपके ब्राउज़र में क्या रखा जाता है और क्यों। | तुमच्या ब्राउझरमध्ये काय ठेवले जाते आणि का. | તમારા બ્રાઉઝરમાં શું રખાય છે અને કેમ.
Subscription and Refund Policy | सदस्यता और रिफंड नीति | सदस्यता आणि परतावा धोरण | સભ્યપદ અને રિફંડ નીતિ
Health2App does not currently take payments. | Health2App अभी कोई भुगतान नहीं लेता। | Health2App सध्या कोणतेही पैसे घेत नाही. | Health2App હાલ કોઈ ચુકવણી લેતું નથી.
Medical Advertising and Social Media Policy | चिकित्सा विज्ञापन और सोशल मीडिया नीति | वैद्यकीय जाहिरात आणि सोशल मीडिया धोरण | તબીબી જાહેરાત અને સોશિયલ મીડિયા નીતિ
Standards for how Health2App presents itself. | Health2App खुद को कैसे पेश करता है, उसके मानक। | Health2App स्वतःला कसे सादर करते याचे निकष. | Health2App પોતાને કેવી રીતે રજૂ કરે છે તેના ધોરણો.
Data Breach Response Summary | डेटा लीक होने पर कार्रवाई | डेटा उघड झाल्यास कार्यवाही | ડેટા લીક થાય ત્યારે કાર્યવાહી
What happens if personal data is exposed. | निजी डेटा बाहर आ जाए तो क्या होता है। | वैयक्तिक डेटा उघड झाल्यास काय होते. | વ્યક્તિગત ડેટા બહાર આવે તો શું થાય છે.
Third-Party Processing Summary | बाहरी सेवाओं की जानकारी | बाह्य सेवांची माहिती | બહારની સેવાઓની માહિતી
Outside services that may handle information. | बाहरी सेवाएं जो जानकारी संभाल सकती हैं। | माहिती हाताळू शकणाऱ्या बाह्य सेवा. | માહિતી સંભાળી શકે તેવી બહારની સેવાઓ.
Google authentication failed. | Google से साइन इन नहीं हो सका। | Google ने साइन इन होऊ शकले नाही. | Google થી સાઇન ઇન થઈ શક્યું નહીં.
Google authentication error. | Google साइन इन में त्रुटि। | Google साइन इनमध्ये त्रुटी. | Google સાઇન ઇનમાં ભૂલ.
Unable to sign in | साइन इन नहीं हो सका | साइन इन होऊ शकले नाही | સાઇન ઇન થઈ શક્યું નહીં
Hide password | पासवर्ड छिपाएं | पासवर्ड लपवा | પાસવર્ડ છુપાવો
Show password | पासवर्ड दिखाएं | पासवर्ड दाखवा | પાસવર્ડ બતાવો
Connecting Google Account... | Google खाता जोड़ रहे हैं... | Google खाते जोडत आहे... | Google ખાતું જોડાઈ રહ્યું છે...
For adults 18 and over | केवल 18 वर्ष या उससे अधिक के लिए | फक्त 18 वर्षे व त्यावरील व्यक्तींसाठी | ફક્ત 18 વર્ષ કે તેથી વધુ માટે
Create Your Account | अपना खाता बनाएं | तुमचे खाते तयार करा | તમારું ખાતું બનાવો
Save your chats and educational summaries. You can read health topics without an account. | अपनी चैट और सारांश सहेजें। स्वास्थ्य विषय बिना खाते के भी पढ़ सकते हैं। | तुमच्या चॅट आणि सारांश जतन करा. खात्याशिवायही आरोग्य विषय वाचता येतात. | તમારી ચેટ અને સારાંશ સાચવો. ખાતા વગર પણ આરોગ્ય વિષયો વાંચી શકો છો.
Account created successfully! Logging you in... | खाता बन गया। साइन इन हो रहा है... | खाते तयार झाले. साइन इन होत आहे... | ખાતું બની ગયું. સાઇન ઇન થઈ રહ્યું છે...
Full Name | पूरा नाम | पूर्ण नाव | પૂરું નામ
Full name | पूरा नाम | पूर्ण नाव | પૂરું નામ
Enter your name | अपना नाम लिखें | तुमचे नाव लिहा | તમારું નામ લખો
Email Address | ईमेल | ईमेल | ઈમેલ
Email address | ईमेल | ईमेल | ઈમેલ
Password | पासवर्ड | पासवर्ड | પાસવર્ડ
Min 6 chars | कम से कम 6 अक्षर | किमान 6 अक्षरे | ઓછામાં ઓછા 6 અક્ષર
Confirm Password | पासवर्ड फिर से लिखें | पासवर्ड पुन्हा लिहा | પાસવર્ડ ફરી લખો
Confirm password | पासवर्ड फिर से लिखें | पासवर्ड पुन्हा लिहा | પાસવર્ડ ફરી લખો
Repeat password | पासवर्ड दोबारा | पासवर्ड पुन्हा | પાસવર્ડ ફરીથી
Creating Account... | खाता बन रहा है... | खाते तयार होत आहे... | ખાતું બની રહ્યું છે...
Create account | खाता बनाएं | खाते तयार करा | ખાતું બનાવો
Already have an account? | पहले से खाता है? | आधीच खाते आहे? | પહેલેથી ખાતું છે?
Sign In | साइन इन करें | साइन इन करा | સાઇન ઇન કરો
Please enter both email and password. | ईमेल और पासवर्ड दोनों लिखें। | ईमेल आणि पासवर्ड दोन्ही लिहा. | ઈમેલ અને પાસવર્ડ બંને લખો.
Please complete all required fields. | सभी ज़रूरी जानकारी भरें। | सर्व आवश्यक माहिती भरा. | બધી જરૂરી માહિતી ભરો.
Password must be at least 6 characters. | पासवर्ड कम से कम 6 अक्षर का होना चाहिए। | पासवर्ड किमान 6 अक्षरांचा असावा. | પાસવર્ડ ઓછામાં ઓછા 6 અક્ષરનો હોવો જોઈએ.
Passwords do not match. | दोनों पासवर्ड मेल नहीं खाते। | दोन्ही पासवर्ड जुळत नाहीत. | બંને પાસવર્ડ મેળ ખાતા નથી.
Please confirm your age and agree to the account data notice. | अपनी उम्र की पुष्टि करें और खाते की जानकारी वाली सूचना से सहमति दें। | तुमच्या वयाची खात्री करा आणि खाते माहिती सूचनेस संमती द्या. | તમારી ઉંમરની પુષ્ટિ કરો અને ખાતાની માહિતી સૂચના સાથે સંમત થાઓ.
Password reset by email is not available yet. Please write to {x} from your account email. | ईमेल से पासवर्ड बदलना अभी उपलब्ध नहीं है। अपने खाते के ईमेल से {x} पर लिखें। | ईमेलद्वारे पासवर्ड बदलणे अद्याप उपलब्ध नाही. तुमच्या खात्याच्या ईमेलवरून {x} वर लिहा. | ઈમેલથી પાસવર્ડ બદલવાનું હજી ઉપલબ્ધ નથી. તમારા ખાતાના ઈમેલથી {x} પર લખો.
Medically reviewed: {x} | चिकित्सकीय समीक्षा: {x} | वैद्यकीय तपासणी: {x} | તબીબી સમીક્ષા: {x}
Review pending | समीक्षा बाकी है | तपासणी बाकी आहे | સમીક્ષા બાકી છે
Medical content developed under the editorial guidance of Dr. Pratap Madhukar. | चिकित्सा सामग्री डॉ. प्रताप मधुकर के संपादकीय मार्गदर्शन में तैयार की गई है। | वैद्यकीय मजकूर डॉ. प्रताप मधुकर यांच्या संपादकीय मार्गदर्शनाखाली तयार केला आहे. | તબીબી સામગ્રી ડૉ. પ્રતાપ મધુકરના સંપાદકીય માર્ગદર્શન હેઠળ તૈયાર કરવામાં આવી છે.
For health education only. Not a substitute for medical consultation, diagnosis or treatment. | केवल स्वास्थ्य शिक्षा के लिए। यह डॉक्टर की सलाह, निदान या इलाज का विकल्प नहीं है। | फक्त आरोग्य शिक्षणासाठी. हा डॉक्टरांचा सल्ला, निदान किंवा उपचाराला पर्याय नाही. | ફક્ત આરોગ્ય શિક્ષણ માટે. આ ડૉક્ટરની સલાહ, નિદાન કે સારવારનો વિકલ્પ નથી.
In an emergency, call your local emergency number or go to the nearest emergency department. | आपात स्थिति में स्थानीय आपातकालीन नंबर पर कॉल करें या नज़दीकी इमरजेंसी विभाग जाएं। | आपत्कालीन स्थितीत स्थानिक आपत्कालीन क्रमांकावर कॉल करा किंवा जवळच्या आपत्कालीन विभागात जा. | ઇમરજન્સીમાં સ્થાનિક ઇમરજન્સી નંબર પર કૉલ કરો અથવા નજીકના ઇમરજન્સી વિભાગમાં જાઓ.
Content ID: | सामग्री ID: | मजकूर ID: | સામગ્રી ID:
Version: | संस्करण: | आवृत्ती: | આવૃત્તિ:
Language: | भाषा: | भाषा: | ભાષા:
`;

const LANGS = ['HI', 'MR', 'GU'];
const DICTIONARY = { HI: {}, MR: {}, GU: {} };
for (const line of `${COMMON_TEXT}\n${TOPIC_TEXT}`.split('\n')) {
  const [english, ...translations] = line.split(' | ').map((part) => part.trim());
  if (english) LANGS.forEach((lang, i) => { if (translations[i]) DICTIONARY[lang][english] = translations[i]; });
}

export const hasTranslation = (lang, text) => Boolean(DICTIONARY[lang]?.[text.trim()]);

export function translateText(lang, text, vars) {
  let result = (typeof text === 'string' && DICTIONARY[lang]?.[text.trim()]) || text;
  if (vars) for (const [name, value] of Object.entries(vars)) result = result.split(`{${name}}`).join(value);
  return result;
}
