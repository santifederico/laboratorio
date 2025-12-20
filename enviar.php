<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $mail = new PHPMailer(true);

    try {
        // 1. Ajustes de Codificación
        $mail->CharSet = 'UTF-8';
        $mail->Encoding = 'base64';

        // 2. CONFIGURACIÓN SMTP (DonWeb)
        $mail->isSMTP();
        $mail->Host       = 'c2711919.ferozo.com'; 
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@laboratoriobrujula.com.ar';
        $mail->Password   = 'Lab*2025';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = 465;

        // 3. DESTINATARIOS Y ASUNTO CON CODIFICACIÓN
        $mail->setFrom('info@laboratoriobrujula.com.ar', 'Postulaciones | Laboratorio de la Brújula');
        $mail->addAddress('info@laboratoriobrujula.com.ar'); 
        $mail->addReplyTo($_POST['email'], $_POST['nombre']);

        // Formatear el asunto para que soporte acentos en Gmail/Outlook
        $asunto_texto = 'Nueva postulación: ' . $_POST['area'];
        $mail->Subject = '=?UTF-8?B?' . base64_encode($asunto_texto) . '?=';

        // 4. ADJUNTO (CV)
        if (isset($_FILES['cv']) && $_FILES['cv']['error'] == UPLOAD_ERR_OK) {
            $mail->addAttachment($_FILES['cv']['tmp_name'], $_FILES['cv']['name']);
        }

        // 5. CONTENIDO CON DISEÑO
        $mail->isHTML(true);
        $mail->Body = "
            <div style='font-family: Arial, sans-serif; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 10px; overflow: hidden;'>
                <div style='background-color: #003366; color: white; padding: 20px; text-align: center;'>
                    <h2 style='margin: 0;'>Nueva Postulación Recibida</h2>
                </div>
                <div style='padding: 20px;'>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Nombre:</strong> {$_POST['nombre']}</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Email:</strong> {$_POST['email']}</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Teléfono:</strong> {$_POST['telefono']}</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Área de interés:</strong> {$_POST['area']}</p>
                    <p style='padding-bottom: 10px;'><strong>LinkedIn:</strong> {$_POST['linkedin']}</p>
                </div>
                <div style='background-color: #f9f9f9; color: #777; padding: 10px; text-align: center; font-size: 12px;'>
                    Mensaje enviado desde el sector Investigación y Desarrollo de Laboratorio Brújula.
                </div>
            </div>
        ";

        // 6. ENVÍO Y REDIRECCIÓN
        $mail->send();
        
        // Cambiamos el alert por la redirección a tu página de gracias
        header("Location: gracias.html");
        exit();

    } catch (Exception $e) {
        echo "Error al enviar: {$mail->ErrorInfo}";
    }
}