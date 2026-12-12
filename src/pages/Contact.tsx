
import ContactForm from "../components/ContactForm";

function Contact() {
    return (
        <section className="contact-page">

            <div className="contact-header">
                <h1>Contact NexaFlow</h1>
                <p>
                    Have questions or ideas? We'd love to hear from you.
                </p>
            </div>

            <ContactForm />

        </section>
    );
}

export default Contact;

