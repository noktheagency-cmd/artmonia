import type { Metadata } from "next";
import { managedMetadata } from "@/lib/managed-metadata";
import DeleteAccountForm from "./DeleteAccountForm";
import styles from "./delete.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return managedMetadata("Artmonia Mobile | Hesabın silinməsi", "Artmonia Mobile hesabınızı və əlaqəli məlumatlarınızı silin.", "/hesabi-sil");
}

export default function DeleteAccountPage() {
  return (
    <main className={styles.page}>
      <article className={styles.card}>
        <p className={styles.eyebrow}>Artmonia Mobile</p>
        <h1>Hesabın silinməsi</h1>
        <p>Artmonia Mobile tətbiqindəki hesabınızı burada silə bilərsiniz. Tətbiqdə istifadə etdiyiniz e-poçt və şifrə ilə daxil olun, sonra silməni təsdiqləyin.</p>
        <DeleteAccountForm />
        <h2>Nə silinir?</h2>
        <ul>
          <li>Giriş hesabınız (e-poçt, şifrə, sessiyalar) və mobil profiliniz</li>
          <li>İcma profiliniz, postlarınız, şəkilləriniz, şərhləriniz, bəyənmələriniz, bloklamalarınız və şikayətləriniz</li>
          <li>Push tokenləriniz və bildiriş seçimləriniz</li>
          <li>QR davamiyyət yoxlamasının tətbiq tərəfindəki texniki qeydləri</li>
        </ul>
        <h2>Nə saxlanıla bilər?</h2>
        <p>Akademiyada təhsil almısınızsa, dərs, davamiyyət, ödəniş və müəllim qeydləri kimi akademik qeydlər Artmonia ERP-də akademiyanın uçot və qanuni öhdəlikləri üçün saxlanıla bilər. Onların da silinməsini <a href="mailto:artmoniaacademy@gmail.com">artmoniaacademy@gmail.com</a> ünvanından tələb edə bilərsiniz.</p>
        <p>Daxil ola bilmirsinizsə, qeydiyyatda istifadə etdiyiniz e-poçtdan <a href="mailto:artmoniaacademy@gmail.com?subject=Hesab%C4%B1n%20silinm%C9%99si">artmoniaacademy@gmail.com</a> ünvanına “Hesabın silinməsi” mövzusu ilə yazın.</p>
        <p className={styles.links}><a href="/mexfilik-siyaseti">Məxfilik siyasəti</a> · <a href="/istifade-sertleri">İstifadə şərtləri</a></p>
      </article>
    </main>
  );
}
