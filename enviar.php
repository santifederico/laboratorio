<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $mail = new PHPMailer(true);

    try {
        $mail->CharSet = 'UTF-8';

        // CONFIGURACIÓN SMTP
        $mail->isSMTP();
        $mail->Host       = 'c2711919.ferozo.com'; 
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@laboratoriobrujula.com.ar';
        $mail->Password   = 'Lab*2025';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = 465;

        // REMITENTE CON CODIFICACIÓN ESPECIAL PARA ACENTOS
        $remitente_nombre = 'Postulaciones | Laboratorio de la Brújula';
        $mail->setFrom('info@laboratoriobrujula.com.ar', '=?UTF-8?B?' . base64_encode($remitente_nombre) . '?=');
        
        $mail->addAddress('info@laboratoriobrujula.com.ar'); 
        $mail->addReplyTo($_POST['email'], $_POST['nombre']);

        // ASUNTO CON CODIFICACIÓN
        $asunto_texto = 'Nueva postulación: ' . $_POST['area'];
        $mail->Subject = '=?UTF-8?B?' . base64_encode($asunto_texto) . '?=';

        if (isset($_FILES['cv']) && $_FILES['cv']['error'] == UPLOAD_ERR_OK) {
            $mail->addAttachment($_FILES['cv']['tmp_name'], $_FILES['cv']['name']);
        }

        $mail->isHTML(true);
        $mail->Body = "
            <div style='font-family: Arial, sans-serif; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 10px; overflow: hidden;'>
                <div style='background-color: #023d25ff; color: white; padding: 20px; text-align: center;'>
                    <h2 style='margin: 0;'>Nueva postulación recibida</h2>
                </div>
                <div style='padding: 20px;'>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Nombre:</strong> " . htmlspecialchars($_POST['nombre']) . "</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Email:</strong> " . htmlspecialchars($_POST['email']) . "</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Teléfono:</strong> " . htmlspecialchars($_POST['telefono']) . "</p>
                    <p style='padding-bottom: 10px;'><strong>LinkedIn:</strong> " . htmlspecialchars($_POST['linkedin']) . "</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>Área de interés:</strong> " . htmlspecialchars($_POST['area']) . "</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>¿Tomó curso?:</strong> " . htmlspecialchars($_POST['curso']) . "</p>
                    <p style='border-bottom: 1px solid #eee; padding-bottom: 10px;'><strong>¿Participó en algún proyecto?:</strong> " . htmlspecialchars($_POST['experiencia']) . "</p>
                </div>
            </div>
        ";

        // 6. ENVÍO, POPUP Y REDIRECCIÓN
        $mail->send();
        
        // Generamos el Popup y luego redirigimos al index
        echo "<script>
            alert('Muchas gracias, hemos recibimos sus datos correctamente. Nos pondremos en contacto a la brevedad.');
            window.location.href='/index.html'; 
        </script>";
        exit();

    } catch (Exception $e) {
        // Si hay un error, también avisamos con un popup
        echo "<script>
            alert('Hubo un error al enviar los datos: {$mail->ErrorInfo}');
            window.history.back();
        </script>";
    }
}