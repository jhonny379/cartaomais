// Funcionalidade para upload e preview de fotos
document.addEventListener('DOMContentLoaded', function() {
    // Elementos para upload de fotos
    const fotoInput1 = document.getElementById('foto1');
    const fotoInput2 = document.getElementById('foto2');
    const previewFoto1 = document.getElementById('previewFoto1');
    const previewFoto2 = document.getElementById('previewFoto2');
    
    // Variáveis para armazenar as fotos em base64
    let foto1Base64 = '';
    let foto2Base64 = '';
    
    // Função para lidar com o upload e preview da foto 1
    fotoInput1.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Armazenar a imagem em base64
                foto1Base64 = e.target.result;
                
                // Mostrar preview
                const img = document.createElement('img');
                img.src = foto1Base64;
                previewFoto1.innerHTML = '';
                previewFoto1.appendChild(img);
                previewFoto1.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Função para lidar com o upload e preview da foto 2
    fotoInput2.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Armazenar a imagem em base64
                foto2Base64 = e.target.result;
                
                // Mostrar preview
                const img = document.createElement('img');
                img.src = foto2Base64;
                previewFoto2.innerHTML = '';
                previewFoto2.appendChild(img);
                previewFoto2.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Modificar a função de envio do formulário para incluir as fotos
    const form = document.getElementById('cadastroForm');
    const originalSubmit = form.onsubmit;
    
    form.onsubmit = function(e) {
        // Se já existe um handler, vamos preservá-lo
        if (typeof originalSubmit === 'function') {
            originalSubmit.call(this, e);
        }
        
        // Prevenir envio padrão se não foi feito pelo handler original
        if (!e.defaultPrevented) {
            e.preventDefault();
        }
        
        // Obter dados existentes ou criar array vazio
        const existingData = JSON.parse(localStorage.getItem('cadastrosMais')) || [];
        
        // Se existem dados, vamos atualizar o último registro com as fotos
        if (existingData.length > 0) {
            const lastEntry = existingData[existingData.length - 1];
            lastEntry.foto1 = foto1Base64;
            lastEntry.foto2 = foto2Base64;
            
            // Salvar de volta no localStorage
            localStorage.setItem('cadastrosMais', JSON.stringify(existingData));
            console.log('Fotos salvas com sucesso!');
        }
        
        // Limpar previews após salvar
        previewFoto1.innerHTML = '';
        previewFoto2.innerHTML = '';
        previewFoto1.classList.remove('has-image');
        previewFoto2.classList.remove('has-image');
        foto1Base64 = '';
        foto2Base64 = '';
        
        // Mostrar modal de sucesso se não foi mostrado pelo handler original
        const modal = document.getElementById('successModal');
        if (modal && modal.style.display !== 'flex') {
            modal.style.display = 'flex';
        }
    };
});