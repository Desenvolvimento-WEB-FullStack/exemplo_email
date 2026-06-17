import htmlTemplate from "./templates/recuperacao_senha.js";
import enviarEmail from "./utils/sendEmail.js";

enviarEmail("henrique.cavalcante@edu.sc.senai.br", htmlTemplate);
