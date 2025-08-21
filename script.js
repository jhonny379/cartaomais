document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM - Usando seletores mais eficientes
    const form = document.getElementById('cadastroForm');
    const modal = document.getElementById('successModal');
    const closeBtn = document.querySelector('.close');
    
    // Elementos para upload de fotos
    const fotoInput1 = document.getElementById('foto1');
    const fotoInput2 = document.getElementById('foto2');
    const previewFoto1 = document.getElementById('previewFoto1');
    const previewFoto2 = document.getElementById('previewFoto2');
    
    // Variáveis para armazenar as fotos em base64
    let foto1Base64 = '';
    let foto2Base64 = '';
    
    // Máscaras para os campos - Referências armazenadas para evitar múltiplas buscas no DOM
    const telefoneInput = document.getElementById('telefone');
    const cpfInput = document.getElementById('cpf');
    const cepInput = document.getElementById('cep');
    
    // Cache de outros elementos frequentemente usados
    const enderecoInput = document.getElementById('endereco');
    const cidadeInput = document.getElementById('cidade');
    const estadoInput = document.getElementById('estado');
    
    // Aplicar máscara ao telefone
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        
        if (value.length > 2) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        }
        if (value.length > 10) {
            value = `${value.slice(0, 10)}-${value.slice(10)}`;
        }
        
        e.target.value = value;
    });
    
    // Aplicar máscara ao CPF
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        
        if (value.length > 3) {
            value = `${value.slice(0, 3)}.${value.slice(3)}`;
        }
        if (value.length > 7) {
            value = `${value.slice(0, 7)}.${value.slice(7)}`;
        }
        if (value.length > 11) {
            value = `${value.slice(0, 11)}-${value.slice(11)}`;
        }
        
        e.target.value = value;
    });
    
    // Aplicar máscara ao CEP
    cepInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 8) value = value.slice(0, 8);
        
        if (value.length > 5) {
            value = `${value.slice(0, 5)}-${value.slice(5)}`;
        }
        
        e.target.value = value;
    });
    
    // Buscar CEP - Usando as referências em cache e adicionando debounce
    let cepTimeout;
    cepInput.addEventListener('blur', function() {
        const cep = this.value.replace(/\D/g, '');
        
        // Limpar timeout anterior para implementar debounce
        clearTimeout(cepTimeout);
        
        if (cep.length === 8) {
            // Adicionar indicador visual de carregamento
            cepInput.classList.add('loading');
            
            // Usar debounce para evitar múltiplas requisições
            cepTimeout = setTimeout(() => {
                fetch(`https://viacep.com.br/ws/${cep}/json/`)
                    .then(response => response.json())
                    .then(data => {
                        if (!data.erro) {
                            // Usar referências em cache em vez de buscar no DOM novamente
                            enderecoInput.value = `${data.logradouro}, ${data.bairro}`;
                            cidadeInput.value = data.localidade;
                            estadoInput.value = data.uf;
                        }
                        cepInput.classList.remove('loading');
                    })
                    .catch(error => {
                        console.error('Erro ao buscar CEP:', error);
                        cepInput.classList.remove('loading');
                    });
            }, 300); // 300ms de debounce
        }
    });
    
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
    
    // Referências adicionais para otimização
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    
    // Validar formulário e salvar dados - Otimizado
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar campos usando referências em cache
        const nome = nomeInput.value;
        const email = emailInput.value;
        const telefone = telefoneInput.value;
        const cpf = cpfInput.value;
        const endereco = enderecoInput.value;
        const cidade = cidadeInput.value;
        const estado = estadoInput.value;
        const cep = cepInput.value;
        
        // Validação básica
        if (!nome || !email || !telefone || !cpf || !endereco || !cidade || !estado || !cep) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }
        
        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um email válido!');
            return;
        }
        
        // Criar objeto com os dados do formulário
        const formData = {
            nome,
            email,
            telefone,
            cpf,
            endereco,
            cidade,
            estado,
            cep,
            foto1: foto1Base64,
            foto2: foto2Base64,
            dataRegistro: new Date().toISOString()
        };
        
        // Salvar no localStorage
        saveFormData(formData);
        
        // Mostrar modal de sucesso
        showSuccessModal();
        
        // Limpar formulário e previews
        form.reset();
        previewFoto1.innerHTML = '';
        previewFoto2.innerHTML = '';
        previewFoto1.classList.remove('has-image');
        previewFoto2.classList.remove('has-image');
        foto1Base64 = '';
        foto2Base64 = '';
    });
    
    // Função para salvar dados no localStorage
    function saveFormData(data) {
        // Obter dados existentes ou criar array vazio
        const existingData = JSON.parse(localStorage.getItem('cadastrosMais')) || [];
        
        // Adicionar novo registro
        existingData.push(data);
        
        // Salvar de volta no localStorage
        localStorage.setItem('cadastrosMais', JSON.stringify(existingData));
        
        console.log('Dados salvos com sucesso:', data);
    }
    
    // Função para mostrar modal de sucesso
    function showSuccessModal() {
        modal.style.display = 'flex';
    }
    
    // Fechar modal ao clicar no X
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Fechar modal ao clicar fora dele
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});