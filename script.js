function handleDropdownChange(selectElement) {
    const container = document.getElementById('dropdown-container');
    const dropdowns = container.querySelectorAll('.service-dropdown');
    
    // 選択された値が空でない場合（何かが選択された場合）
    if (selectElement.value !== '') {
        // 最後のドロップダウンが選択されたかチェック
        const isLastDropdown = selectElement === dropdowns[dropdowns.length - 1];
        
        if (isLastDropdown) {
            // 新しいドロップダウンを追加
            addNewDropdown();
        }
    } else {
        // 選択が未選択状態に戻された場合
        const wrapper = selectElement.parentElement;
        const allDropdowns = container.querySelectorAll('.dropdown-wrapper');
        
        // 最後のドロップダウンでない場合のみ削除
        if (wrapper !== allDropdowns[allDropdowns.length - 1]) {
            wrapper.remove();
        }
    }
    
    updateCombinationsList();
}

function addNewDropdown() {
    const container = document.getElementById('dropdown-container');
    const newWrapper = document.createElement('div');
    newWrapper.className = 'dropdown-wrapper';
    
    newWrapper.innerHTML = `
        <select class="service-dropdown" onchange="handleDropdownChange(this)">
            <option value="">SIMを選択してください</option>
            <option value="音声SIM">音声SIM</option>
            <option value="音声eSIM">音声eSIM</option>
            <option value="データeSIM">データeSIM</option>
            <option value="データ">データ</option>
            <option value="SMS">SMS</option>
        </select>
    `;
    
    container.appendChild(newWrapper);
    updateCombinationsList();
}

function clearAllDropdowns() {
    const container = document.getElementById('dropdown-container');
    const dropdowns = container.querySelectorAll('.service-dropdown');
    
    // 全てのドロップダウンを未選択状態に戻す
    dropdowns.forEach(dropdown => {
        dropdown.value = '';
    });
    
    // 最初のドロップダウン以外を削除
    const wrappers = container.querySelectorAll('.dropdown-wrapper');
    for (let i = 1; i < wrappers.length; i++) {
        wrappers[i].remove();
    }
    
    updateCombinationsList();
}

// SIMのデータ量と料金の定義
const simData = {
    '音声SIM': [
        { data: '2ギガ', price: 850 },
        { data: '5ギガ', price: 950 },
        { data: '10ギガ', price: 1400 },
        { data: '15ギガ', price: 1800 },
        { data: '25ギガ', price: 2000 },
        { data: '35ギガ', price: 2400 },
        { data: '45ギガ', price: 3300 },
        { data: '55ギガ', price: 3900 }
    ],
    '音声eSIM': [
        { data: '2ギガ', price: 850 },
        { data: '5ギガ', price: 950 },
        { data: '10ギガ', price: 1400 },
        { data: '15ギガ', price: 1800 },
        { data: '25ギガ', price: 2000 },
        { data: '35ギガ', price: 2400 },
        { data: '45ギガ', price: 3300 },
        { data: '55ギガ', price: 3900 }
    ],
    'データeSIM': [
        { data: '2ギガ', price: 440 },
        { data: '5ギガ', price: 650 },
        { data: '10ギガ', price: 1050 },
        { data: '15ギガ', price: 1430 },
        { data: '25ギガ', price: 1650 },
        { data: '35ギガ', price: 2240 },
        { data: '45ギガ', price: 2940 },
        { data: '55ギガ', price: 3540 }
    ],
    'データ': [
        { data: '2ギガ', price: 740 },
        { data: '5ギガ', price: 860 },
        { data: '10ギガ', price: 1300 },
        { data: '15ギガ', price: 1730 },
        { data: '25ギガ', price: 1950 },
        { data: '35ギガ', price: 2340 },
        { data: '45ギガ', price: 3240 },
        { data: '55ギガ', price: 3840 }
    ],
    'SMS': [
        { data: '2ギガ', price: 820 },
        { data: '5ギガ', price: 930 },
        { data: '10ギガ', price: 1370 },
        { data: '15ギガ', price: 1780 },
        { data: '25ギガ', price: 1980 },
        { data: '35ギガ', price: 2380 },
        { data: '45ギガ', price: 3280 },
        { data: '55ギガ', price: 3880 }
    ]
};

function updateCombinationsList() {
    const container = document.getElementById('dropdown-container');
    const combinationsList = document.getElementById('combinations-list');
    const dropdowns = container.querySelectorAll('.service-dropdown');
    
    // 選択された値を取得（順列として扱う）
    const selectedValues = [];
    dropdowns.forEach(dropdown => {
        if (dropdown.value !== '') {
            selectedValues.push(dropdown.value);
        }
    });
    
    // 組合せリストを更新
    if (selectedValues.length > 0) {
        combinationsList.innerHTML = '';
        
        // 選択されたSIMのリストを表示（重複をカウント）
        const selectedCounts = {};
        selectedValues.forEach(sim => {
            selectedCounts[sim] = (selectedCounts[sim] || 0) + 1;
        });
        
        const selectedList = document.createElement('div');
        selectedList.className = 'selected-sims';
        selectedList.innerHTML = '<h3>選択されたSIM:</h3>';
        let index = 1;
        Object.entries(selectedCounts).forEach(([sim, count]) => {
            const item = document.createElement('div');
            item.className = 'combination-item';
            item.textContent = `${index}. ${sim} × ${count}個`;
            selectedList.appendChild(item);
            index++;
        });
        combinationsList.appendChild(selectedList);
        
        // データ量の組み合わせ表を表示
        const tableContainer = document.createElement('div');
        tableContainer.className = 'table-container';
        tableContainer.innerHTML = '<h3>データ量の組み合わせ:</h3>';
        
        const table = createCombinationsTable(selectedValues, selectedCounts);
        tableContainer.appendChild(table);
        combinationsList.appendChild(tableContainer);
        
    } else {
        combinationsList.innerHTML = '<p>選択されたSIMがありません。</p>';
    }
}

function createCombinationsTable(selectedValues, selectedCounts) {
    const table = document.createElement('table');
    table.className = 'combinations-table';
    
    // ヘッダー行を作成
    const headerRow = document.createElement('tr');
    
    // ソート可能なヘッダーを作成
    const priceHeader = document.createElement('th');
    priceHeader.innerHTML = '合計料金 <span class="sort-icon" onclick="sortTable(\'price\')">↕</span>';
    priceHeader.className = 'sortable-header';
    headerRow.appendChild(priceHeader);
    
    const dataHeader = document.createElement('th');
    dataHeader.innerHTML = '合計ギガ <span class="sort-icon" onclick="sortTable(\'data\')">↕</span>';
    dataHeader.className = 'sortable-header';
    headerRow.appendChild(dataHeader);
    
    // 個別のSIMのヘッダーを作成
    selectedValues.forEach((sim, index) => {
        const th = document.createElement('th');
        th.textContent = `SIM${index + 1}: ${sim}`;
        headerRow.appendChild(th);
    });
    table.appendChild(headerRow);
    
    // 順列として全ての組み合わせを生成
    const permutations = generatePermutations(selectedValues);
    
    // 合計ギガと料金でグループ化して重複を除去
    const uniqueCombinations = groupByTotal(permutations, selectedValues);
    
    // 組み合わせの行を作成
    uniqueCombinations.forEach(combination => {
        const row = document.createElement('tr');
        
        // 合計料金を左端に表示
        const priceTd = document.createElement('td');
        priceTd.textContent = `${combination.totalPrice.toLocaleString()}円`;
        priceTd.className = 'total-price';
        priceTd.setAttribute('data-price', combination.totalPrice);
        row.appendChild(priceTd);
        
        // 合計ギガを表示
        const dataTd = document.createElement('td');
        dataTd.textContent = `${combination.totalData}ギガ`;
        dataTd.className = 'total-data';
        dataTd.setAttribute('data-data', combination.totalData);
        row.appendChild(dataTd);
        
        // 各SIMの個別選択内容を表示
        selectedValues.forEach((sim, index) => {
            const td = document.createElement('td');
            const data = combination.representative[index];
            td.textContent = `${data.data} (${data.price.toLocaleString()}円)`;
            row.appendChild(td);
        });
        
        table.appendChild(row);
    });
    
    return table;
}

function generatePermutations(selectedValues) {
    const permutations = [];
    
    // 各SIMのデータ量オプションを取得
    const simOptions = selectedValues.map(sim => simData[sim]);
    
    // 再帰的に順列を生成
    function generateRecursive(currentPermutation, simIndex) {
        if (simIndex === selectedValues.length) {
            permutations.push([...currentPermutation]);
            return;
        }
        
        const currentSim = selectedValues[simIndex];
        const options = simOptions[simIndex];
        
        options.forEach(option => {
            currentPermutation[simIndex] = { sim: currentSim, ...option };
            generateRecursive(currentPermutation, simIndex + 1);
        });
    }
    
    generateRecursive([], 0);
    return permutations;
}

function groupByTotal(permutations, selectedValues) {
    const grouped = new Map();
    
    permutations.forEach(permutation => {
        // 合計料金と合計ギガを計算
        let totalPrice = 0;
        let totalData = 0;
        
        permutation.forEach(item => {
            totalPrice += item.price;
            totalData += parseInt(item.data.replace('ギガ', ''));
        });
        
        // キーとして合計料金と合計ギガの組み合わせを使用
        const key = `${totalPrice}-${totalData}`;
        
        if (!grouped.has(key)) {
            // 代表的な組み合わせを作成（順列の順序を保持）
            const representative = [];
            permutation.forEach(item => {
                representative.push(item);
            });
            
            grouped.set(key, {
                totalPrice,
                totalData,
                representative,
                count: 1
            });
        } else {
            grouped.get(key).count++;
        }
    });
    
    return Array.from(grouped.values()).sort((a, b) => a.totalPrice - b.totalPrice);
}

// ソート機能
let currentSort = { column: null, direction: 'asc' };

function sortTable(column) {
    const table = document.querySelector('.combinations-table');
    if (!table) return;
    
    const tbody = table.querySelector('tbody') || table;
    const rows = Array.from(tbody.querySelectorAll('tr')).slice(1); // ヘッダー行を除外
    
    // ソート方向を決定
    if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
    }
    
    // 行をソート
    rows.sort((a, b) => {
        let aValue, bValue;
        
        if (column === 'price') {
            aValue = parseInt(a.querySelector('.total-price').getAttribute('data-price'));
            bValue = parseInt(b.querySelector('.total-price').getAttribute('data-price'));
        } else if (column === 'data') {
            aValue = parseInt(a.querySelector('.total-data').getAttribute('data-data'));
            bValue = parseInt(b.querySelector('.total-data').getAttribute('data-data'));
        }
        
        if (currentSort.direction === 'asc') {
            return aValue - bValue;
        } else {
            return bValue - aValue;
        }
    });
    
    // ソートされた行を再配置
    rows.forEach(row => tbody.appendChild(row));
    
    // ソートアイコンを更新
    updateSortIcons(column);
}

function updateSortIcons(activeColumn) {
    const headers = document.querySelectorAll('.sortable-header');
    headers.forEach(header => {
        const icon = header.querySelector('.sort-icon');
        if (header.textContent.includes(activeColumn === 'price' ? '合計料金' : '合計ギガ')) {
            icon.textContent = currentSort.direction === 'asc' ? '↑' : '↓';
        } else {
            icon.textContent = '↕';
        }
    });
}
