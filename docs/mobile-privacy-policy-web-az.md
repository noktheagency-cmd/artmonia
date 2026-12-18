# Artmonia Mobile — Məxfilik siyasəti

Artmonia Mobile (Google Play paket adı `com.nokthe.artmonia`) Artmonia Akademiyasının tələbələrinə təhsil məlumatlarını görmək, dərs davamiyyətini qeyd etmək, tapşırıqları göndərmək və icmada iştirak etmək imkanı verir. Tələbə olmayan qeydiyyatlı istifadəçilər akademiya xəbərlərindən və icmadan istifadə edə bilər. Tətbiqdən istifadə [İstifadə şərtləri](/istifade-sertleri) ilə tənzimlənir. Məlumatlarla bağlı müraciətlər üçün **artmoniaacademy@gmail.com** ünvanına yaza bilərsiniz.

## Hansı məlumatları işləyirik?

| Məlumat | İstifadə məqsədi |
| --- | --- |
| Qeydiyyatda daxil edilən ad, soyad, e-poçt, telefon nömrəsi və şifrə | Hesab yaratmaq, e-poçtu təsdiqləmək və hesabın ERP-dəki tələbə qeydi ilə uyğunluğunu yoxlamaq. Şifrə yalnız Supabase Auth tərəfindən şifrələnmiş şəkildə saxlanılır, ERP-yə ötürülmür. |
| E-poçt, hesab və sessiya identifikatorları | Hesaba giriş və təhlükəsizlik. Giriş Supabase Auth vasitəsilə aparılır. |
| Ad, daxil edilmiş telefon, profil şəkli, proqram və müəllim məlumatları | Tələbə profilini göstərmək və tədrisi təşkil etmək. |
| Dərs cədvəli, mövzular, davamiyyət, müəllim qeydləri, paket qalığı, tapşırıqlar və göndərilmiş fayllar | Dərsləri və tapşırıqları idarə etmək. Akademik məlumatların mənbəyi Artmonia ERP-dir. |
| Tədris irəliləyişi, XP, Fırça xalı və sıralama | Tətbiqdə tədris nəticələrini göstərmək. |
| QR yoxlaması üçün quraşdırma identifikatoru və iştirak qeydləri | Dərsdə iştirakı və cihaz bağlantısını yoxlamaq. |
| İcma profili, postlar, şəkillər, şərhlər, bəyənmələr, bloklamalar və şikayətlər | Tələbə icmasını işlətmək və şikayətlərə baxmaq. |
| Push tokeni və bildiriş seçimləri | Dərs, tapşırıq və akademiya bildirişlərini çatdırmaq. |
| Texniki və təhlükəsizlik qeydləri | Xətaları araşdırmaq və xidməti qorumaq. |

Kamera QR kodunu oxumaq üçün, foto kitabxanası isə sizin seçdiyiniz şəkil və faylları əlavə etmək üçün istifadə olunur.

## Məlumatları kim görə bilər?

Tələbənin akademik məlumatlarına tələbənin özü, səlahiyyətinə uyğun müəllimlər və ERP əməkdaşları daxil ola bilər. Tapşırıq faylları müəllim tərəfindən yoxlanılır. İcmada yayımlanan post və şərhlər digər daxil olmuş tələbələrə görünür. Şikayətlər və gizlədilmiş məzmun səlahiyyətli moderatorlara görünə bilər.

Hesab, verilənlər bazası və fayllar üçün Supabase, akademik məlumatlar üçün Artmonia ERP, push bildirişləri üçün Expo və cihazın Apple və ya Google bildiriş xidmətləri istifadə olunur. Bu xidmətlərə funksiyaları yerinə yetirmək üçün zəruri məlumat ötürülə bilər.

## Saytın analitikası

Artmonia saytında Google Analytics istifadə olunur. Sayta baxış və səhifələrdən istifadə barədə texniki məlumatlar Google tərəfindən emal edilə bilər. Bu məlumatlardan saytın istifadəsini ölçmək üçün istifadə edirik.

## Saxlanma və silinmə

Məlumatlar hesabın və tədris xidmətinin işləməsi, təhlükəsizlik və müraciətlərin araşdırılması üçün lazım olduğu müddətdə saxlanılır. Fərqli məlumat növləri və ehtiyat nüsxələri üçün müddətlər fərqlənə bilər.

## Hesabın silinməsi

Hesabınızı istənilən vaxt özünüz silə bilərsiniz: [artmoniya.com/hesabi-sil](/hesabi-sil) səhifəsində tətbiqdəki e-poçt və şifrənizlə daxil olub silməni təsdiqləyin. Silmə dərhal həyata keçirilir və geri qaytarılmır.

Hesab silindikdə bunlar silinir:

- Giriş hesabınız (e-poçt, şifrə, sessiyalar) və mobil profiliniz;
- İcma profiliniz, postlarınız, şəkilləriniz, şərhləriniz, bəyənmələriniz, bloklamalarınız və şikayətləriniz;
- Push tokenləriniz və bildiriş seçimləriniz;
- QR davamiyyət yoxlamasının tətbiq tərəfindəki texniki qeydləri.

Akademiyada təhsil almısınızsa, dərs, davamiyyət, ödəniş və müəllim qeydləri kimi akademik qeydlər Artmonia ERP-də akademiyanın uçot və qanuni öhdəlikləri üçün saxlanıla bilər; onlar mobil hesabınızla əlaqələndirilməkdən çıxır. Bu qeydlərin də silinməsini, məlumatlara çıxışı və ya düzəlişi **artmoniaacademy@gmail.com** ünvanından tələb edə bilərsiniz. Ehtiyat nüsxələrindəki qalıqlar həmin nüsxələrin saxlanma müddəti bitdikdə avtomatik silinir.

Daxil ola bilmirsinizsə, qeydiyyatda istifadə etdiyiniz e-poçtdan **artmoniaacademy@gmail.com** ünvanına "Hesabın silinməsi" mövzusu ilə yazın.

## İcma təhlükəsizliyi

İstifadəçilər post və şərhlərdən şikayət edə və başqa icma üzvlərini bloklaya bilərlər. Şikayətlər səlahiyyətli moderator tərəfindən yoxlanılır. Təhlükəsizlik və məlumatlarla bağlı müraciət üçün **artmoniaacademy@gmail.com** ünvanından istifadə edin.

## Dəyişikliklər

Bu siyasət dəyişdikdə yenilənmiş mətn bu səhifədə yerləşdiriləcək. Məxfiliklə bağlı suallarınızı **artmoniaacademy@gmail.com** ünvanına göndərə bilərsiniz.

