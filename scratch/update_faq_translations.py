# -*- coding: utf-8 -*-
import os
import re

FAQ_DATA = {
    'ja': {
        'nav_faq': 'よくある質問',
        'faq': {
            'tag': 'FAQ',
            'title': 'よくある質問',
            'subtitle': 'Scam Detectorに関する疑問や気になる点についてお答えします。',
            'tryDemoBtn': 'デモページで判定を試す',
            'items': [
                {
                    'q': 'このボットは無料ですか？',
                    'a': 'はい。すべての機能を完全無料でご利用いただけます。'
                },
                {
                    'q': '有料化や広告を追加する予定はありますか？',
                    'a': 'いいえ。今のところ有料化や広告掲載の予定はございません。安心してご利用ください。'
                },
                {
                    'q': '自分の画像でテストすることはできますか？',
                    'a': 'はい。当サイトのデモページにアクセスいただくことで、ブラウザ上でローカル判定を行うことが可能です。画像が外部サーバーへ送信されることはありません。',
                    'hasDemoLink': True
                },
                {
                    'q': '検知精度が95%以上と曖昧になっているのはなぜですか？',
                    'a': '導入サーバー数が少なく、正確な数値を計測できないためです。今後の運用とデータ蓄積を通じて、より詳細な精度検証を継続してまいります。'
                },
                {
                    'q': '導入に必要なDiscord権限は何ですか？',
                    'a': 'メッセージの閲覧、メッセージの削除、メンバーのタイムアウト/キック/BAN、およびログチャンネルへの送信権限が必要です。サーバー管理者が設定した自動処置アクションに応じて必要な権限を付与してください。'
                },
                {
                    'q': 'サーバーに送信された画像は保存されますか？',
                    'a': 'いいえ。画像は詐欺判定のためだけにメモリ上でリアルタイム解析され、サーバーディスクへの恒久的保存や外部への提供は一切行われません。'
                }
            ]
        }
    },
    'en': {
        'nav_faq': 'FAQ',
        'faq': {
            'tag': 'FAQ',
            'title': 'Frequently Asked Questions',
            'subtitle': 'Find answers to common questions about Scam Detector.',
            'tryDemoBtn': 'Try Image Checker Demo',
            'items': [
                {
                    'q': 'Is this bot completely free to use?',
                    'a': 'Yes. All features and protections are available completely free of charge.'
                },
                {
                    'q': 'Are there any plans for paid tiers or advertisements?',
                    'a': 'No. There are currently no plans to introduce paid tiers or display ads.'
                },
                {
                    'q': 'Can I test the detection with my own images?',
                    'a': 'Yes. You can test your images on our Live Demo page, where inference runs entirely locally in your browser without uploading files to any server.',
                    'hasDemoLink': True
                },
                {
                    'q': 'Why is the detection accuracy stated vaguely as "over 95%"?',
                    'a': 'Because the number of installed servers is currently small, making it difficult to calculate precise long-term statistics. We will continue updating our accuracy metrics as data accumulates.'
                },
                {
                    'q': 'What permissions does the bot require on my Discord server?',
                    'a': 'It requires permissions to Read Messages, Manage Messages (Delete), Moderate Members (Timeout), Kick/Ban Members, and Send Messages in the log channel, depending on your configured actions.'
                },
                {
                    'q': 'Are scanned images stored on your servers?',
                    'a': 'No. Images are processed in-memory in real time solely for fraud detection and are never permanently saved to disk or shared with third parties.'
                }
            ]
        }
    },
    'es': {
        'nav_faq': 'Preguntas frecuentes',
        'faq': {
            'tag': 'FAQ',
            'title': 'Preguntas Frecuentes',
            'subtitle': 'Respuestas a las dudas más habituales sobre Scam Detector.',
            'tryDemoBtn': 'Probar demo de detección',
            'items': [
                {
                    'q': '¿Este bot es gratuito?',
                    'a': 'Sí. Todas las funciones de protección están disponibles de forma totalmente gratuita.'
                },
                {
                    'q': '¿Hay planes de cobrar o añadir anuncios?',
                    'a': 'No. Actualmente no tenemos planes de monetización ni de incluir publicidad.'
                },
                {
                    'q': '¿Puedo probar la detección con mis propias imágenes?',
                    'a': 'Sí. Puedes acceder a nuestra página de Demostración para realizar pruebas locales en tu navegador, sin que las imágenes salgan de tu dispositivo.',
                    'hasDemoLink': True
                },
                {
                    'q': '¿Por qué la precisión se indica como "más del 95%"?',
                    'a': 'Porque el número de servidores activos aún es pequeño, lo que impide calcular un porcentaje estadístico exacto a gran escala.'
                },
                {
                    'q': '¿Qué permisos necesita el bot en el servidor?',
                    'a': 'Requiere permisos para ver mensajes, eliminar mensajes, aplicar timeout, expulsar o banear miembros, y enviar mensajes al canal de registros según las acciones configuradas.'
                },
                {
                    'q': '¿Se guardan las imágenes analizadas en sus servidores?',
                    'a': 'No. Las imágenes se procesan en tiempo real en la memoria y nunca se guardan en disco ni se comparten con terceros.'
                }
            ]
        }
    },
    'pt-BR': {
        'nav_faq': 'Perguntas Frequentes',
        'faq': {
            'tag': 'FAQ',
            'title': 'Perguntas Frequentes',
            'subtitle': 'Encontre respostas para as principais dúvidas sobre o Scam Detector.',
            'tryDemoBtn': 'Testar no Demo do Navegador',
            'items': [
                {
                    'q': 'Este bot é totalmente gratuito?',
                    'a': 'Sim. Todos os recursos e proteções são totalmente gratuitos.'
                },
                {
                    'q': 'Há planos para cobrar ou colocar anúncios?',
                    'a': 'Não. No momento, não há planos de cobrança ou exibição de anúncios.'
                },
                {
                    'q': 'Posso testar a detecção com minhas próprias imagens?',
                    'a': 'Sim. Você pode acessar a página de Demonstração e testar imagens localmente no seu navegador, sem enviar arquivos para nenhum servidor.',
                    'hasDemoLink': True
                },
                {
                    'q': 'Por que a precisão de detecção é descrita como "mais de 95%"?',
                    'a': 'Porque o número de servidores instalados ainda é pequeno para calcular uma porcentagem estatística exata em larga escala.'
                },
                {
                    'q': 'Quais permissões o bot precisa no Discord?',
                    'a': 'Requer permissões para ler e apagar mensagens, aplicar timeout, expulsar ou banir membros, e enviar relatórios para o canal de logs.'
                },
                {
                    'q': 'As imagens analisadas são salvas nos servidores?',
                    'a': 'Não. As imagens são processadas na memória em tempo real apenas para detecção e nunca são salvas em disco ou compartilhadas.'
                }
            ]
        }
    },
    'fr': {
        'nav_faq': 'FAQ',
        'faq': {
            'tag': 'FAQ',
            'title': 'Foire Aux Questions',
            'subtitle': 'Trouvez les réponses aux questions les plus fréquentes sur Scam Detector.',
            'tryDemoBtn': 'Tester la Démo en Ligne',
            'items': [
                {
                    'q': 'Ce bot est-il gratuit ?',
                    'a': 'Oui. Toutes les fonctionnalités de protection sont totalement gratuites.'
                },
                {
                    'q': 'Prévoyez-vous une version payante ou des publicités ?',
                    'a': 'Non. Il n’est actuellement pas prévu d’ajouter d’abonnements payants ni de publicités.'
                },
                {
                    'q': 'Puis-je tester la détection avec mes propres images ?',
                    'a': 'Oui. Vous pouvez accéder à notre page de Démo pour tester vos images localement dans le navigateur, sans qu’elles soient envoyées sur un serveur.',
                    'hasDemoLink': True
                },
                {
                    'q': 'Pourquoi la précision est-elle indiquée comme "supérieure à 95%" ?',
                    'a': 'Parce que le nombre de serveurs utilisateurs est encore restreint, ce qui ne permet pas d’établir un pourcentage statistique exact à grande échelle.'
                },
                {
                    'q': 'De quelles permissions le bot a-t-il besoin sur Discord ?',
                    'a': 'Il nécessite les permissions de lire et supprimer les messages, d’exclure temporairement, d’expulser ou de bannir des membres, et d’envoyer des logs.'
                },
                {
                    'q': 'Les images analysées sont-elles conservées sur vos serveurs ?',
                    'a': 'Non. Les images sont traitées en mémoire en temps réel pour l’analyse et ne sont jamais enregistrées sur disque ni partagées.'
                }
            ]
        }
    },
    'de': {
        'nav_faq': 'FAQ',
        'faq': {
            'tag': 'FAQ',
            'title': 'Häufig gestellte Fragen',
            'subtitle': 'Antworten auf die wichtigsten Fragen zu Scam Detector.',
            'tryDemoBtn': 'Demo im Browser testen',
            'items': [
                {
                    'q': 'Ist dieser Bot kostenlos?',
                    'a': 'Ja. Alle Schutzfunktionen können vollständig kostenlos genutzt werden.'
                },
                {
                    'q': 'Gibt es Pläne für kostenpflichtige Versionen oder Werbung?',
                    'a': 'Nein. Derzeit sind weder kostenpflichtige Funktionen noch Werbeeinblendungen geplant.'
                },
                {
                    'q': 'Kann ich den Bot mit eigenen Bildern testen?',
                    'a': 'Ja. Sie können unsere Live-Demo-Seite aufrufen, auf der die Erkennung lokal in Ihrem Browser läuft, ohne dass Bilder hochgeladen werden.',
                    'hasDemoLink': True
                },
                {
                    'q': 'Warum wird die Erkennungsgenauigkeit vage mit "über 95%" angegeben?',
                    'a': 'Weil die Anzahl der installierten Server noch gering ist und genaue statistische Langzeitwerte erst noch ermittelt werden.'
                },
                {
                    'q': 'Welche Berechtigungen benötigt der Bot auf Discord?',
                    'a': 'Er benötigt Berechtigungen zum Lesen und Löschen von Nachrichten, zum Timeouten, Kicken oder Bannen von Mitgliedern sowie zum Senden von Protokollen.'
                },
                {
                    'q': 'Werden gescannte Bilder auf Ihren Servern gespeichert?',
                    'a': 'Nein. Bilder werden ausschließlich im flüchtigen Speicher in Echtzeit analysiert und niemals dauerhaft gespeichert oder weitergegeben.'
                }
            ]
        }
    },
    'zh-CN': {
        'nav_faq': '常见问题',
        'faq': {
            'tag': 'FAQ',
            'title': '常见问题解答',
            'subtitle': '解答关于 Scam Detector 机器人的常见疑问。',
            'tryDemoBtn': '前往在线演示测试',
            'items': [
                {
                    'q': '这个机器人完全免费吗？',
                    'a': '是的。所有防护功能均可完全免费使用。'
                },
                {
                    'q': '未来会推出付费版本或添加广告吗？',
                    'a': '不会。目前没有任何收费或投放广告的计划，请放心使用。'
                },
                {
                    'q': '我可以用自己的图片进行测试吗？',
                    'a': '可以。您可以访问本站的“在线演示”页面，推理完全在您的浏览器本地运行，图片不会上传到任何服务器。',
                    'hasDemoLink': True
                },
                {
                    'q': '为什么检测准确率模糊地写为“95%以上”？',
                    'a': '因为目前安装的服务器数量较少，样本规模尚无法得出精准的统计数字。后续会随着运行持续完善统计指标。'
                },
                {
                    'q': '机器人在 Discord 社区中需要什么权限？',
                    'a': '根据您配置的处置动作，需要“读取消息”、“管理消息（删除）”、“禁言成员”、“踢出/封禁成员”以及向日志频道发送消息的权限。'
                },
                {
                    'q': '发送到服务器中的图片会被保存吗？',
                    'a': '不会。图片仅在内存中进行实时推理分析，绝不会保存到服务器磁盘或与第三方共享。'
                }
            ]
        }
    },
    'zh-TW': {
        'nav_faq': '常見問題',
        'faq': {
            'tag': 'FAQ',
            'title': '常見問題解答',
            'subtitle': '解答關於 Scam Detector 機器人的常見疑問。',
            'tryDemoBtn': '前往線上展示測試',
            'items': [
                {
                    'q': '這個機器人完全免費嗎？',
                    'a': '是的。所有防護功能皆可完全免費使用。'
                },
                {
                    'q': '未來會推出付費版本或加入廣告嗎？',
                    'a': '不會。目前沒有任何收費或置入廣告的規劃，請安心使用。'
                },
                {
                    'q': '我可以用自己的圖片進行測試嗎？',
                    'a': '可以。您可以造訪本站的「線上展示」頁面，推論完全在您的瀏覽器本地執行，圖片絕不傳輸至任何伺服器。',
                    'hasDemoLink': True
                },
                {
                    'q': '為什麼檢測準確率模糊地寫為「95%以上」？',
                    'a': '因為目前安裝的伺服器數量較少，樣本規模尚無法得出精準的長期統計數字。後續會隨累積數據持續更新。'
                },
                {
                    'q': '機器人在 Discord 社群中需要什麼權限？',
                    'a': '依您設定的處置動作，需要「讀取訊息」、「管理訊息（刪除）」、「將成員設為靜音」、「踢出/封鎖成員」以及向日誌頻道發送訊息的權限。'
                },
                {
                    'q': '發送到伺服器中的圖片會被儲存嗎？',
                    'a': '不會。圖片僅在記憶體中進行即時推論分析，絕不會儲存至伺服器磁碟或與第三方分享。'
                }
            ]
        }
    },
    'ko': {
        'nav_faq': '자주 묻는 질문',
        'faq': {
            'tag': 'FAQ',
            'title': '자주 묻는 질문',
            'subtitle': 'Scam Detector 봇에 대해 궁금한 점을 안내해 드립니다.',
            'tryDemoBtn': '데모 페이지에서 테스트하기',
            'items': [
                {
                    'q': '이 봇은 무료로 이용할 수 있나요?',
                    'a': '네. 모든 기능과 보안 보호 조치를 완전 무료로 이용하실 수 있습니다.'
                },
                {
                    'q': '유료화나 광고를 추가할 계획이 있나요?',
                    'a': '아니요. 현재 유료 플랜이나 광고 게재 계획은 전혀 없습니다. 안심하고 사용하세요.'
                },
                {
                    'q': '사용자 본인의 이미지로 직접 테스트할 수 있나요?',
                    'a': '네. 웹사이트의 데모 페이지에서 브라우저 내 로컬 추론을 통해 외부 서버 전송 없이 안전하게 테스트하실 수 있습니다.',
                    'hasDemoLink': True
                },
                {
                    'q': '검출 정확도가 95% 이상으로 모호하게 표기된 이유는 무엇인가요?',
                    'a': '현재 봇이 도입된 서버 수가 적어 대규모의 정확한 통계 수치를 산출하기 어렵기 때문입니다. 운영이 지속됨에 따라 정확도 지표를 지속적으로 업데이트할 예정입니다.'
                },
                {
                    'q': 'Discord 서버 도입에 필요한 권한은 무엇인가요?',
                    'a': '메시지 읽기, 메시지 관리(삭제), 멤버 타임아웃, 멤버 추방/차단 및 로그 채널 메시지 전송 권한이 필요합니다.'
                },
                {
                    'q': '서버에 올라온 이미지가 별도로 저장되나요?',
                    'a': '아니요. 이미지는 실시간 사기 판별을 위해 메모리 상에서만 즉시 분석되며 디스크에 영구 저장되거나 외부에 공유되지 않습니다.'
                }
            ]
        }
    },
    'hi': {
        'nav_faq': 'अक्सर पूछे जाने वाले प्रश्न',
        'faq': {
            'tag': 'FAQ',
            'title': 'अक्सर पूछे जाने वाले प्रश्न',
            'subtitle': 'Scam Detector बॉट के बारे में सामान्य प्रश्नों के उत्तर।',
            'tryDemoBtn': 'डेमो पेज पर छवि जांचें',
            'items': [
                {
                    'q': 'क्या यह बॉट पूरी तरह से मुफ़्त है?',
                    'a': 'हाँ। सभी सुरक्षा सुविधाएं पूरी तरह से मुफ़्त में उपलब्ध हैं।'
                },
                {
                    'q': 'क्या सशुल्क संस्करण या विज्ञापन जोड़ने की कोई योजना है?',
                    'a': 'नहीं। वर्तमान में कोई सशुल्क योजना या विज्ञापन जोड़ने की योजना नहीं है।'
                },
                {
                    'q': 'क्या मैं अपनी छवियों के साथ परीक्षण कर सकता हूँ?',
                    'a': 'हाँ। आप हमारे लाइव डेमो पेज पर ब्राउज़र में स्थानीय रूप से छवियों का परीक्षण कर सकते हैं।',
                    'hasDemoLink': True
                },
                {
                    'q': 'पहचान सटीकता 95%+ के रूप में क्यों दी गई है?',
                    'a': 'क्योंकि वर्तमान में सक्रिय सर्वरों की संख्या कम है, जिससे सटीक आँकड़े निकालना संभव नहीं है।'
                },
                {
                    'q': 'बॉट को कौन सी अनुमतियाँ चाहिए?',
                    'a': 'संदेश पढ़ने, हटाने, सदस्यों को टाइमआउट/किक/बैन करने और लॉग चैनल में संदेश भेजने की अनुमति चाहिए।'
                },
                {
                    'q': 'क्या जांची गई छवियां सर्वर पर संग्रहीत की जाती हैं?',
                    'a': 'नहीं। छवियां केवल वास्तविक समय में विश्लेषण की जाती हैं और कभी संग्रहीत नहीं की जाती हैं।'
                }
            ]
        }
    },
    'bn': {
        'nav_faq': 'সাধারণ জিজ্ঞাসা',
        'faq': {
            'tag': 'FAQ',
            'title': 'সাধারণ জিজ্ঞাসা (FAQ)',
            'subtitle': 'Scam Detector বট সম্পর্কিত সাধারণ প্রশ্নের উত্তর।',
            'tryDemoBtn': 'ডেমো পেজে পরীক্ষা করুন',
            'items': [
                {
                    'q': 'এই বটটি কি সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়?',
                    'a': 'হ্যাঁ। সমস্ত নিরাপত্তা ফিচার সম্পূর্ণ বিনামূল্যে ব্যবহারযোগ্য।'
                },
                {
                    'q': 'ভবিষ্যতে কোনো পেইড সংস্করণ বা বিজ্ঞাপন যুক্ত করার পরিকল্পনা আছে কি?',
                    'a': 'না। বর্তমানে কোনো পেইড প্ল্যান বা বিজ্ঞাপন যুক্ত করার পরিকল্পনা নেই।'
                },
                {
                    'q': 'আমি কি আমার নিজস্ব ছবি দিয়ে পরীক্ষা করতে পারি?',
                    'a': 'হ্যাঁ। আমাদের ডেমো পেজে ব্রাউজারের মাধ্যমে ছবি আপলোড না করেই স্থানীয়ভাবে পরীক্ষা করতে পারবেন।',
                    'hasDemoLink': True
                },
                {
                    'q': 'সনাক্তকরণ নির্ভুলতা ৯৫%+ হিসাবে অস্পষ্ট কেন?',
                    'a': 'কারণ বর্তমানে ইনস্টল করা সার্ভারের সংখ্যা কম, তাই সুনির্দিষ্ট পরিসংখ্যান নির্ধারণ করা কঠিন।'
                },
                {
                    'q': 'বটটির ডিসকর্ড সার্ভারে কী কী পারমিশন প্রয়োজন?',
                    'a': 'মেসেজ পড়া, ডিলিট করা, টাইমআউট/কিক/ব্যান করা এবং লগ চ্যানেলে মেসেজ পাঠানোর পারমিশন প্রয়োজন।'
                },
                {
                    'q': 'স্ক্যান করা ছবিগুলো কি সার্ভারে সংরক্ষণ করা হয়?',
                    'a': 'না। ছবিগুলো শুধুমাত্র রিয়েল-টাইমে মেমরিতে বিশ্লেষণ করা হয় এবং কখনো সেভ করা হয় না।'
                }
            ]
        }
    },
    'ar': {
        'nav_faq': 'الأسئلة الشائعة',
        'faq': {
            'tag': 'FAQ',
            'title': 'الأسئلة الشائعة',
            'subtitle': 'إجابات على الأسئلة الأكثر تداولاً حول بوت Scam Detector.',
            'tryDemoBtn': 'تجربة فحص الصور في صفحة العرض',
            'items': [
                {
                    'q': 'هل هذا البوت مجاني تماماً؟',
                    'a': 'نعم. جميع ميزات الحماية متاحة مجاناً بالكامل دون أي رسوم.'
                },
                {
                    'q': 'هل هناك خطط لفرض رسوم أو إضافة إعلانات؟',
                    'a': 'لا. لا توجد أي خطط حالياً لإضافة ميزات مدفوعة أو عرض إعلانات.'
                },
                {
                    'q': 'هل يمكنني تجربة الفحص بصوري الخاصة؟',
                    'a': 'نعم. يمكنك التوجه لصفحة التجربة الحية لفحص صورك محلياً داخل المتصفح دون رفعها إلى أي خادم.',
                    'hasDemoLink': True
                },
                {
                    'q': 'لماذا تم تحديد دقة الفحص بأكثر من 95% بشكل عام؟',
                    'a': 'نظراً لأن عدد الخوادم المشتركة حالياً لا يزال صغيراً، مما يصعب حساب نسبة دقيقة على نطاق واسع.'
                },
                {
                    'q': 'ما هي الصلاحيات المطلوبة للبوت في سيرفر ديسكورد؟',
                    'a': 'يتطلب صلاحيات قراءة الرسائل وحذفها، وإعطاء تايم آوت أو طرد أو حظر الأعضاء، وإرسال التقارير في قناة السجلات.'
                },
                {
                    'q': 'هل يتم تخزين الصور المفحوصة في خوادمكم؟',
                    'a': 'لا. تُعالج الصور في الذاكرة المؤقتة فورياً لأغراض الفحص فقط ولا يتم حفظها على القرص أو مشاركتها مطلقاً.'
                }
            ]
        }
    },
    'ru': {
        'nav_faq': 'Частые вопросы',
        'faq': {
            'tag': 'FAQ',
            'title': 'Часто Задаваемые Вопросы',
            'subtitle': 'Ответы на популярные вопросы о боте Scam Detector.',
            'tryDemoBtn': 'Проверить в демо-режиме',
            'items': [
                {
                    'q': 'Этот бот полностью бесплатен?',
                    'a': 'Да. Все защитные функции предоставляются абсолютно бесплатно.'
                },
                {
                    'q': 'Планируется ли платная подписка или реклама?',
                    'a': 'Нет. На данный момент планов по монетизации или рекламе нет.'
                },
                {
                    'q': 'Могу ли я протестировать распознавание на своих изображениях?',
                    'a': 'Да. На странице интерактивного демо вы можете проверить свои изображения локально в браузере без загрузки на сервер.',
                    'hasDemoLink': True
                },
                {
                    'q': 'Почему точность указана приблизительно как "более 95%"?',
                    'a': 'Потому что число серверов пока невелико, что затрудняет сбор масштабной статистики. Данные будут уточняться со временем.'
                },
                {
                    'q': 'Какие права требуются боту на сервере Discord?',
                    'a': 'Требуются права на чтение и удаление сообщений, тайм-аут, кик и бан участников, а также отправку сообщений в канал логов.'
                },
                {
                    'q': 'Сохраняются ли проверенные изображения на ваших серверах?',
                    'a': 'Нет. Изображения обрабатываются в оперативной памяти в реальном времени и никогда не сохраняются на диск.'
                }
            ]
        }
    }
}

def inject_faq():
    file_path = "web/src/i18n/translations.js"
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # 以前の faq: { ... } があれば削除
    content = re.sub(r"\s+faq:\s*\{[\s\S]*?\},", "", content)
    content = re.sub(r"\s+faq:\s*'[^']*',", "", content)

    for lang, data in FAQ_DATA.items():
        lang_escaped = re.escape(lang)

        # 1. nav の demo の直後に faq を挿入
        nav_pattern = rf"('{lang_escaped}'|{lang_escaped}):\s*\{{[\s\S]*?nav:\s*\{{[\s\S]*?(demo:\s*'[^']*',)"
        m = re.search(nav_pattern, content)
        if m:
            target_str = m.group(2)
            content = content.replace(target_str, f"{target_str}\n      faq: '{data['nav_faq']}',", 1)

        # 2. installation: { ... } の直後に faq オブジェクトを挿入
        import json
        faq_obj = data['faq']
        
        # JSオブジェクト文字列を生成
        items_js = "      items: [\n"
        for item in faq_obj['items']:
            safe_q = item['q'].replace("'", "\\'")
            safe_a = item['a'].replace("'", "\\'")
            has_link_str = ",\n          hasDemoLink: true" if item.get('hasDemoLink') else ""
            items_js += f"        {{\n          q: '{safe_q}',\n          a: '{safe_a}'{has_link_str}\n        }},\n"
        items_js += "      ],"

        safe_tag = faq_obj['tag'].replace("'", "\\'")
        safe_title = faq_obj['title'].replace("'", "\\'")
        safe_subtitle = faq_obj['subtitle'].replace("'", "\\'")
        safe_btn = faq_obj['tryDemoBtn'].replace("'", "\\'")

        faq_js = f"""    faq: {{
      tag: '{safe_tag}',
      title: '{safe_title}',
      subtitle: '{safe_subtitle}',
      tryDemoBtn: '{safe_btn}',
{items_js}
    }},"""

        # installation: { ... } の閉じ括弧を探す
        install_pattern = rf"(('{lang_escaped}'|{lang_escaped}):\s*\{{[\s\S]*?installation:\s*\{{[\s\S]*?\}},)"
        m = re.search(install_pattern, content)
        if m:
            target_str = m.group(1)
            content = content.replace(target_str, f"{target_str}\n{faq_js}", 1)

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("translations.js updated with FAQ translations successfully!")

if __name__ == "__main__":
    inject_faq()
