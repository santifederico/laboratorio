<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Requerir los archivos de la carpeta que subiste
require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $mail = new PHPMailer(true);

    try {
        // --- CONFIGURACIÓN DEL SERVIDOR SMTP (Datos de DonWeb) ---
        $mail->isSMTP();
        $mail->Host       = 'c2711919.ferozo.com'; // O el nombre de host que te de DonWeb
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@laboratoriobrujula.com.ar'; // Crea esta cuenta en DonWeb
        $mail->Password   = 'Lab*2025';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // SSL
        $mail->Port       = 465;

        // --- DESTINATARIOS ---
        $mail->setFrom('info@laboratoriobrujula.com.ar', 'Web Laboratorio Brújula');
        $mail->addAddress('info@laboratoriobrujula.com.ar'); // Email donde quieres recibir los CVs
        $mail->addReplyTo($_POST['email'], $_POST['nombre']);

        // --- ADJUNTO ---
        if (isset($_FILES['cv']) && $_FILES['cv']['error'] == UPLOAD_ERR_OK) {
            $mail->addAttachment($_FILES['cv']['tmp_name'], $_FILES['cv']['name']);
        }

        // --- CONTENIDO DEL CORREO ---
        $mail->isHTML(true);
        $mail->Subject = 'Nueva postulacion: ' . $_POST['area'];
        
        // Diseño simple del cuerpo del mensaje
        $mail->Body = "
            <h2>Nueva Postulación Recibida</h2>
            <p><strong>Nombre:</strong> {$_POST['nombre']}</p>
            <p><strong>Email:</strong> {$_POST['email']}</p>
            <p><strong>Teléfono:</strong> {$_POST['telefono']}</p>
            <p><strong>Área:</strong> {$_POST['area']}</p>
            <p><strong>LinkedIn:</strong> {$_POST['linkedin']}</p>
        ";

        $mail->send();
        echo "<script>alert('Tu postulación fue enviada con éxito.'); window.location.href='index.html';</script>";

    } catch (Exception $e) {
        echo "Error al enviar: {$mail->ErrorInfo}";
    }
}