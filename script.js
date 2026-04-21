const areaCodes = {
    '11': '北京市',
    '12': '天津市',
    '13': '河北省',
    '14': '山西省',
    '15': '内蒙古自治区',
    '21': '辽宁省',
    '22': '吉林省',
    '23': '黑龙江省',
    '31': '上海市',
    '32': '江苏省',
    '33': '浙江省',
    '34': '安徽省',
    '35': '福建省',
    '36': '江西省',
    '37': '山东省',
    '41': '河南省',
    '42': '湖北省',
    '43': '湖南省',
    '44': '广东省',
    '45': '广西壮族自治区',
    '46': '海南省',
    '50': '重庆市',
    '51': '四川省',
    '52': '贵州省',
    '53': '云南省',
    '54': '西藏自治区',
    '61': '陕西省',
    '62': '甘肃省',
    '63': '青海省',
    '64': '宁夏回族自治区',
    '65': '新疆维吾尔自治区',
    '71': '台湾省',
    '81': '香港特别行政区',
    '82': '澳门特别行政区'
};

const weight = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
const checkCode = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

function validateIdCard(idCard) {
    idCard = idCard.toUpperCase();
    
    if (!/^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dX]$/.test(idCard)) {
        return { valid: false, message: '身份证号码格式不正确' };
    }
    
    const provinceCode = idCard.substring(0, 2);
    if (!areaCodes[provinceCode]) {
        return { valid: false, message: '地址编码不存在' };
    }
    
    const birthday = idCard.substring(6, 14);
    const year = parseInt(birthday.substring(0, 4));
    const month = parseInt(birthday.substring(4, 6));
    const day = parseInt(birthday.substring(6, 8));
    
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) {
        return { valid: false, message: '出生日期无效' };
    }
    
    let sum = 0;
    for (let i = 0; i < 17; i++) {
        sum += parseInt(idCard[i]) * weight[i];
    }
    const mod = sum % 11;
    if (checkCode[mod] !== idCard[17]) {
        return { valid: false, message: '校验码错误' };
    }
    
    const gender = parseInt(idCard[16]) % 2 === 1 ? '男' : '女';
    const address = areaCodes[provinceCode];
    
    return {
        valid: true,
        idCard: idCard,
        province: address,
        birthday: `${year}年${month}月${day}日`,
        gender: gender
    };
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hidden');
    }, 2000);
}

function displayResult(result) {
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    
    let html = '';
    
    if (result.valid) {
        html = `
            <div class="result-item">
                <span class="result-label">校验状态</span>
                <span class="result-value success">✓ 合法有效</span>
            </div>
            <div class="result-item">
                <span class="result-label">身份证号</span>
                <span class="result-value">${result.idCard}</span>
            </div>
            <div class="result-item">
                <span class="result-label">归属地区</span>
                <span class="result-value">${result.province}</span>
            </div>
            <div class="result-item">
                <span class="result-label">出生日期</span>
                <span class="result-value">${result.birthday}</span>
            </div>
            <div class="result-item">
                <span class="result-label">性别</span>
                <span class="result-value">${result.gender}</span>
            </div>
        `;
    } else {
        html = `
            <div class="result-item">
                <span class="result-label">校验状态</span>
                <span class="result-value error">✗ ${result.message}</span>
            </div>
        `;
    }
    
    resultContent.innerHTML = html;
    resultSection.classList.remove('hidden');
}

function copyResult() {
    const resultContent = document.getElementById('resultContent');
    const items = resultContent.querySelectorAll('.result-item');
    let text = '';
    
    items.forEach(item => {
        const label = item.querySelector('.result-label').textContent;
        const value = item.querySelector('.result-value').textContent;
        text += `${label}: ${value}\n`;
    });
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('复制成功！');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('复制成功！');
    });
}

function clearAll() {
    document.getElementById('idCardInput').value = '';
    document.getElementById('resultSection').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
    const idCardInput = document.getElementById('idCardInput');
    const checkBtn = document.getElementById('checkBtn');
    const clearBtn = document.getElementById('clearBtn');
    const copyBtn = document.getElementById('copyBtn');
    
    checkBtn.addEventListener('click', function() {
        const idCard = idCardInput.value.trim();
        if (!idCard) {
            showToast('请输入身份证号码');
            return;
        }
        const result = validateIdCard(idCard);
        displayResult(result);
    });
    
    clearBtn.addEventListener('click', clearAll);
    copyBtn.addEventListener('click', copyResult);
    
    idCardInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkBtn.click();
        }
    });
});