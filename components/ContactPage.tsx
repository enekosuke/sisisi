import React, { useState, FormEvent } from 'react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'one',
    contactMethod: '',
    message: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = (): boolean => {
    const newErrors = { name: '', email: '', message: '' };
    let isValid = true;
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio.';
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es obligatorio.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El formato del correo no es válido.';
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es obligatorio.';
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus('submitting');
      console.log('Form data submitted:', formData);
      setTimeout(() => {
        setStatus('success');
      }, 1500);
    }
  };

  if (status === 'success') {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-4 text-center animate-fadeInUp">
        <span className="material-symbols-outlined text-6xl text-[var(--accent-ocre)]">mark_email_read</span>
        <h2 className="text-3xl font-bold mt-4">¡Mensaje Enviado!</h2>
        <p className="mt-2 text-lg text-[var(--text-subtle)]">Gracias por contactarnos. Tu voz alimenta esta sabiduría.</p>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAWkDGc_TPAbMHdS8Nk9a4JaVwV44cZgWC4H5qrBvlK7obxZ2VX0lEMyKIFfcOlhC8nDMA6LRpXNZQuNdJbIZV-eIQGRSHG5ZLqwiUxNJj0SqRYfwIZBSG3A_2ZJgW23wnYBipOpvP3XWHLoxLWDwG0uw1Ymvcd6Jl9NV5GxiCEIBpp_kcHl3jHdS_gubh5f4JJeIJm8V2oBeElNTSLGsUOj34j3XVq1VE9TuXa9FmaXa445NnCBfzAoXuhXGkSrWnhrxLTjqNfkP0')"}}>
      <div className="absolute inset-0 bg-black/50"></div>
      <main className="relative w-full max-w-2xl rounded-xl bg-[var(--bg-color)] dark:bg-[#2c2217] shadow-2xl transition-colors duration-300 animate-fadeInUp">
        <div className="flex flex-col p-8 sm:p-12">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-display">Habla con el Oráculo</h1>
            <p className="text-base font-normal leading-normal text-[var(--text-subtle)]">Tu voz alimenta esta sabiduría. Envíanos tus dudas, sugerencias o colaboraciones.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-8" noValidate>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <label className="flex flex-col flex-1">
                <p className="text-base font-medium leading-normal pb-2">Nombre</p>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input form-input-line w-full h-12 placeholder:text-[var(--text-subtle)] text-base font-normal leading-normal ${errors.name ? 'border-b-[var(--accent-rust)]' : ''}`}
                  placeholder="Tu nombre"
                  type="text"
                />
                {errors.name && <p className="text-xs text-[var(--accent-rust)] mt-1">{errors.name}</p>}
              </label>
              <label className="flex flex-col flex-1">
                <p className="text-base font-medium leading-normal pb-2">Correo</p>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input form-input-line w-full h-12 placeholder:text-[var(--text-subtle)] text-base font-normal leading-normal ${errors.email ? 'border-b-[var(--accent-rust)]' : ''}`}
                  placeholder="tu@correo.com"
                  type="email"
                />
                {errors.email && <p className="text-xs text-[var(--accent-rust)] mt-1">{errors.email}</p>}
              </label>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <label className="flex flex-col flex-1">
                <p className="text-base font-medium leading-normal pb-2">Asunto</p>
                <select 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input form-input-line w-full h-12 text-base font-normal leading-normal appearance-none bg-no-repeat bg-right" 
                    style={{backgroundImage: "url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(149,120,80)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M215.39,92.94a8,8,0,0,0-11.32,0L128,169.05,51.94,92.94a8,8,0,0,0-11.32,11.32l82.05,82.06a8,8,0,0,0,11.32,0l82.06-82.06A8,8,0,0,0,215.39,92.94Z%27%3e%3c/path%3e%3c/svg%3e')"}}
                >
                  <option value="one">Selecciona un asunto</option>
                  <option value="sugerencia">Sugerencia</option>
                  <option value="error">Reportar un Error</option>
                  <option value="colaboracion">Colaboración</option>
                  <option value="otro">Otro</option>
                </select>
              </label>
              <label className="flex flex-col flex-1">
                <p className="text-base font-medium leading-normal pb-2">Método de contacto</p>
                <select
                    name="contactMethod"
                    value={formData.contactMethod}
                    onChange={handleChange}
                    className="form-input form-input-line w-full h-12 text-base font-normal leading-normal appearance-none bg-no-repeat bg-right"
                    style={{backgroundImage: "url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(149,120,80)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M215.39,92.94a8,8,0,0,0-11.32,0L128,169.05,51.94,92.94a8,8,0,0,0-11.32,11.32l82.05,82.06a8,8,0,0,0,11.32,0l82.06-82.06A8,8,0,0,0,215.39,92.94Z%27%3e%3c/path%3e%3c/svg%3e')"}}
                >
                  <option value="">Selecciona un método</option>
                  <option value="email">Correo electrónico</option>
                  <option value="telefono">Teléfono</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col flex-1">
              <p className="text-base font-medium leading-normal pb-2">Mensaje</p>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`form-input form-input-line w-full resize-none min-h-36 placeholder:text-[var(--text-subtle)] text-base font-normal leading-normal ruled-textarea ${errors.message ? 'border-b-[var(--accent-rust)]' : ''}`}
                placeholder="Escribe tu mensaje..."
              ></textarea>
               {errors.message && <p className="text-xs text-[var(--accent-rust)] mt-1">{errors.message}</p>}
            </label>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto self-start rounded-lg bg-[var(--accent-ocre)] px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ocre)] focus:ring-offset-2 focus:ring-offset-[var(--bg-color)] disabled:opacity-50"
            >
              {status === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </form>
          <div className="mt-12 border-t border-[var(--border-color)] pt-6 text-center">
            <p className="text-sm text-[var(--text-subtle)]">O escríbenos directamente a <a className="text-[var(--accent-ocre)] hover:underline" href="mailto:contacto@proverbium.ai">contacto@proverbium.ai</a></p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;