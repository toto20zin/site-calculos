
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}


function calcularBonus() {
    const salario = parseFloat(document.getElementById('salario').value);
    
    if (isNaN(salario) || salario < 0) {
        alert('Por favor, insira um valor válido para o salário!');
        return;
    }

    let bonus = 0;
    if (salario > 2000) {
        bonus = salario * 0.10;
    }

    const salarioFinal = salario + bonus;

    document.getElementById('bonus').textContent = formatarMoeda(bonus);
    document.getElementById('salarioFinal').textContent = formatarMoeda(salarioFinal);
    document.getElementById('result1').classList.add('show');
}


function calcularFrete() {
    const compra = parseFloat(document.getElementById('compra').value);
    
    if (isNaN(compra) || compra < 0) {
        alert('Por favor, insira um valor válido para a compra!');
        return;
    }

    let frete = 0;
    if (compra < 150) {
        frete = 20;
    }

    const totalCompra = compra + frete;

    document.getElementById('frete').textContent = formatarMoeda(frete);
    document.getElementById('totalCompra').textContent = formatarMoeda(totalCompra);
    document.getElementById('result2').classList.add('show');
}


function calcularDescontoCombustivel() {
    const abastecimento = parseFloat(document.getElementById('abastecimento').value);
    
    if (isNaN(abastecimento) || abastecimento < 0) {
        alert('Por favor, insira um valor válido para o abastecimento!');
        return;
    }

    let desconto = 0;
    if (abastecimento > 200) {
        desconto = abastecimento * 0.05;
    }

    const valorFinal = abastecimento - desconto;

    document.getElementById('desconto').textContent = formatarMoeda(desconto);
    document.getElementById('valorFinalCombustivel').textContent = formatarMoeda(valorFinal);
    document.getElementById('result3').classList.add('show');
}


function calcularTaxaServico() {
    const conta = parseFloat(document.getElementById('conta').value);
    
    if (isNaN(conta) || conta < 0) {
        alert('Por favor, insira um valor válido para a conta!');
        return;
    }

    let taxa = 0;
    if (conta > 100) {
        taxa = conta * 0.10;
    }

    const totalConta = conta + taxa;

    document.getElementById('taxa').textContent = formatarMoeda(taxa);
    document.getElementById('totalConta').textContent = formatarMoeda(totalConta);
    document.getElementById('result4').classList.add('show');
}


function calcularMulta() {
    const mensalidade = parseFloat(document.getElementById('mensalidade').value);
    const diasAtraso = parseInt(document.getElementById('diasAtraso').value);
    
    if (isNaN(mensalidade) || isNaN(diasAtraso) || mensalidade < 0 || diasAtraso < 0) {
        alert('Por favor, insira valores válidos!');
        return;
    }

    let multa = 0;
    if (diasAtraso > 0) {
        multa = mensalidade * 0.02;
    }

    const totalAtraso = mensalidade + multa;

    document.getElementById('multa').textContent = formatarMoeda(multa);
    document.getElementById('totalAtraso').textContent = formatarMoeda(totalAtraso);
    document.getElementById('result5').classList.add('show');
}


function calcularCashback() {
    const compra = parseFloat(document.getElementById('compraCompra').value);
    
    if (isNaN(compra) || compra < 0) {
        alert('Por favor, insira um valor válido para a compra!');
        return;
    }

    let cashback = 0;
    if (compra > 300) {
        cashback = compra * 0.05;
    }

    const valorLiquido = compra - cashback;

    document.getElementById('cashback').textContent = formatarMoeda(cashback);
    document.getElementById('valorLiquido').textContent = formatarMoeda(valorLiquido);
    document.getElementById('result6').classList.add('show');
}