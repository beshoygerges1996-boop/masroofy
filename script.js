
// ==========================================
// 1. HTML Elements
// ==========================================

const modal = document.getElementById("transactionModal");
const addBtn = document.getElementById("addTransaction");
const closeBtn = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelModal");

const form = document.getElementById("transactionForm");

const typeInput = document.getElementById("transactionType");
const typeButtons = document.querySelectorAll(".type-btn");

const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const dateInput = document.getElementById("transactionDate");

const transactionsList = document.getElementById("transactionsList");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");
// Monthly Summary Elements
const monthFilter = document.getElementById("monthFilter");
const monthIncomeElement = document.getElementById("monthIncome");
const monthExpenseElement = document.getElementById("monthExpense");
const monthNetElement = document.getElementById("monthNet");
const editSavingsBtn = document.getElementById("editSavingsBtn");
const savingsModal = document.getElementById("savingsModal");
const savingsForm = document.getElementById("savingsForm");
const savingsAmountInput = document.getElementById("savingsAmount");
const closeSavingsBtn = document.getElementById("closeSavingsModal");
const cancelSavingsBtn = document.getElementById("cancelSavingsModal");
// Expense Report Elements
const expenseChart = document.getElementById("expenseChart");
const chartTotal = document.getElementById("chartTotal");
const expenseLegend = document.getElementById("expenseLegend");
// Income vs Expenses Elements
const incomeBar = document.getElementById("incomeBar");
const expenseBar = document.getElementById("expenseBar");

// ==========================================
// Monthly Budget Elements
// ==========================================

const addBudgetBtn = document.getElementById("addBudgetBtn");

const totalBudget = document.getElementById("totalBudget");

const totalBudgetSpent = document.getElementById("totalBudgetSpent");

const totalBudgetRemaining = document.getElementById("totalBudgetRemaining");

const budgetList = document.getElementById("budgetList");

// Budget Storage
const BUDGET_STORAGE_KEY = "masroofy-monthly-budgets";
// Load Budgets from LocalStorage
function getBudgets() {

    const savedBudgets = localStorage.getItem(BUDGET_STORAGE_KEY);

    return savedBudgets ? JSON.parse(savedBudgets) : {};

}
// Save Budgets to LocalStorage
function saveBudgets(budgets) {

    localStorage.setItem(
        BUDGET_STORAGE_KEY,
        JSON.stringify(budgets)
    );

}

// Get Budget Category Name
function getBudgetCategoryName(categoryValue) {

    const category = categories.expense.find(function(item) {
        return item.value === categoryValue;
    });

    return category ? category.label : categoryValue;

}
// Render Monthly Budgets
function renderBudgets() {

    const selectedMonth = monthFilter.value;
    const budgets = getBudgets();

  const monthlyBudgets = budgets[selectedMonth] || {};

// Calculate total budgets
const total = Object.values(monthlyBudgets).reduce(
    (sum, amount) => sum + Number(amount),
    0
);

// Get expenses for selected month
const monthlyExpenses = transactions.filter(item =>
    item.type === "expense" &&
    item.date &&
    item.date.startsWith(selectedMonth)
);

// Calculate spending only in budgeted categories
const spent = monthlyExpenses.reduce(function(sum, item) {

    if (monthlyBudgets[item.category] !== undefined) {
        return sum + Number(item.amount);
    }

    return sum;

}, 0);

// Calculate remaining budget
const remaining = total - spent;

// Update summary
totalBudget.textContent = formatMoney(total);

totalBudgetSpent.textContent = formatMoney(spent);

totalBudgetRemaining.textContent = formatMoney(remaining);

budgetList.innerHTML = "";

    const budgetCategories = Object.keys(monthlyBudgets);

    if (budgetCategories.length === 0) {

        budgetList.innerHTML = `
            <p class="empty-budget">
                لم تقم بإضافة ميزانيات حتى الآن
            </p>
        `;

        return;
    }

   budgetCategories.forEach(function(category) {
    const amount = Number(monthlyBudgets[category]);

    // حساب المصروف الفعلي في التصنيف
    const categorySpent = monthlyExpenses
        .filter(item => item.category === category)
        .reduce((sum, item) => sum + Number(item.amount), 0);

    // حساب المتبقي ونسبة الاستهلاك
    const remaining = amount - categorySpent;

    const percentage = amount > 0
        ? (categorySpent / amount) * 100
        : 0;

    const progressWidth = Math.min(percentage, 100);

    const budgetItem = document.createElement("div");
    budgetItem.className = "budget-item";
budgetItem.innerHTML = `
    <button type="button" class="budget-toggle">
        <strong>${getBudgetCategoryName(category)}</strong>
        <span class="budget-arrow">⌄</span>
    </button>

    <div class="budget-details" hidden>
        <div>
            <span>الميزانية: ${formatMoney(amount)}</span>
            <span>المصروف: ${formatMoney(categorySpent)}</span>
        </div>

        <div>
            <span>المتبقي: ${formatMoney(remaining)}</span>
        </div>

        <div class="budget-progress">
            <div class="budget-progress-bar"
                 style="width: ${progressWidth}%"></div>
        </div>

        <small>استهلكت ${percentage.toFixed(1)}% من الميزانية</small>
    </div>
`;

const toggleButton = budgetItem.querySelector(".budget-toggle");
const budgetDetails = budgetItem.querySelector(".budget-details");

toggleButton.addEventListener("click", function() {
    budgetDetails.hidden = !budgetDetails.hidden;
    budgetItem.classList.toggle("expanded");
});

budgetList.appendChild(budgetItem);
budgetList.appendChild(budgetItem);

}); // إغلاق forEach

} // إغلاق renderBudgets


const comparisonIncomeValue =
    document.getElementById("comparisonIncomeValue");



const comparisonExpenseValue =
    document.getElementById("comparisonExpenseValue");

const comparisonResultLabel =
    document.getElementById("comparisonResultLabel");

const comparisonResultValue =
    document.getElementById("comparisonResultValue");

const expenseRatio =
    document.getElementById("expenseRatio");

// Budget Modal Elements
const budgetModal = document.getElementById("budgetModal");

const budgetForm = document.getElementById("budgetForm");

const budgetCategory = document.getElementById("budgetCategory");

const budgetAmount = document.getElementById("budgetAmount");

const closeBudgetModal = document.getElementById("closeBudgetModal");

const cancelBudgetModal = document.getElementById("cancelBudgetModal");


// ==========================================
// 2. Categories
// ==========================================

const categories = {
    income: [
        { value: "salary", label: "مرتب" },
        { value: "business", label: "مشروع أو تجارة" },
        { value: "gift", label: "هدية" },
        { value: "other", label: "دخل آخر" }
    ],

    expense: [
        { value: "food", label: "طعام ومشروبات" },
        { value: "transport", label: "مواصلات" },
        { value: "shopping", label: "تسوق" },
        { value: "bills", label: "فواتير" },
        { value: "health", label: "صحة ودواء" },
        { value: "entertainment", label: "ترفيه" },
        { value: "other", label: "مصروف آخر" }
    ]
};


// ==========================================
// 3. Transactions Variables
// ==========================================

let transactions = [];


// ==========================================
// 4. IndexedDB Settings
// ==========================================

const DB_NAME = "MasroofyDB";
const DB_VERSION = 1;
const STORE_NAME = "transactions";

const OLD_STORAGE_KEY = "masroofy-transactions";
const MIGRATION_KEY = "masroofy-indexeddb-migrated-v1";

// Monthly savings storage
const SAVINGS_STORAGE_KEY = "masroofy-monthly-savings";

let db = null;
let databaseReady = false;


// ==========================================
// 5. Open Database
// ==========================================

function openDatabase() {

    return new Promise((resolve, reject) => {

        if (!window.indexedDB) {
            reject(new Error("IndexedDB is not supported"));
            return;
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = function(event) {

            const database = event.target.result;

            if (!database.objectStoreNames.contains(STORE_NAME)) {

                database.createObjectStore(STORE_NAME, {
                    keyPath: "id"
                });

            }

        };

        request.onsuccess = function(event) {

            db = event.target.result;

            db.onversionchange = function() {
                db.close();
            };

            resolve(db);

        };

        request.onerror = function() {
            reject(request.error);
        };

        request.onblocked = function() {
            console.warn("Database opening is blocked");
        };

    });

}


// ==========================================
// 6. Save Data to IndexedDB
// ==========================================

function saveTransactionsToDB(items) {

    return new Promise((resolve, reject) => {

        if (!db) {
            reject(new Error("Database is not ready"));
            return;
        }

        const dbTransaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        const store = dbTransaction.objectStore(STORE_NAME);

        store.clear();

        items.forEach(function(item) {
            store.put(item);
        });

        dbTransaction.oncomplete = function() {
            resolve();
        };

        dbTransaction.onerror = function() {
            reject(dbTransaction.error);
        };

        dbTransaction.onabort = function() {
            reject(dbTransaction.error);
        };

    });

}


function saveTransactions() {
    return saveTransactionsToDB(transactions);
}


// ==========================================
// 7. Load Data from IndexedDB
// ==========================================

function loadTransactions() {

    return new Promise((resolve, reject) => {

        const dbTransaction = db.transaction(
            STORE_NAME,
            "readonly"
        );

        const store = dbTransaction.objectStore(STORE_NAME);

        const request = store.getAll();

        request.onsuccess = function() {
            resolve(request.result || []);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });

}


// ==========================================
// 8. Migrate Old LocalStorage Data
// ==========================================

async function migrateOldData() {

    const alreadyMigrated = localStorage.getItem(MIGRATION_KEY);

    if (alreadyMigrated === "true") {
        return;
    }

    // First, check whether IndexedDB already has data.

    const currentData = await loadTransactions();

    if (currentData.length > 0) {

        localStorage.setItem(MIGRATION_KEY, "true");
        return;

    }

    // Read old transactions from LocalStorage.

    const oldData = localStorage.getItem(OLD_STORAGE_KEY);

    if (!oldData) {

        localStorage.setItem(MIGRATION_KEY, "true");
        return;

    }

    try {

        const oldTransactions = JSON.parse(oldData);

        if (!Array.isArray(oldTransactions)) {
            throw new Error("Old transactions format is invalid");
        }

        const validTransactions = oldTransactions.filter(function(item) {

            return (
                item &&
                item.id &&
                (item.type === "income" || item.type === "expense") &&
                Number.isFinite(Number(item.amount)) &&
                Number(item.amount) > 0
            );

        }).map(function(item) {

            return {
                ...item,
                amount: Number(item.amount)
            };

        });

        if (validTransactions.length > 0) {

            await saveTransactionsToDB(validTransactions);

        }

        // Mark migration only after successful processing.

        localStorage.setItem(MIGRATION_KEY, "true");

        console.log("Old transactions migrated successfully.");

    } catch (error) {

        console.error("Migration error:", error);

        alert(
            "تعذر نقل البيانات القديمة تلقائيًا. لم نحذف بياناتك القديمة."
        );

    }

}


// ==========================================
// 9. Today's Date
// ==========================================

function getToday() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

dateInput.value = getToday();
monthFilter.value = getToday().slice(0, 7);


// ==========================================
// 10. Modal Open and Close
// ==========================================

function openModal() {

    if (!databaseReady) {
        alert("انتظر قليلًا حتى يتم تحميل البرنامج");
        return;
    }

    modal.classList.add("show");

}


function closeModal() {

    modal.classList.remove("show");

    form.reset();

    typeInput.value = "income";

    updateTypeButtons();
    updateCategories();

    dateInput.value = getToday();

}


addBtn.addEventListener("click", openModal);

closeBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);


modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});


// ==========================================
// 11. Change Transaction Type
// ==========================================

typeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        typeInput.value = button.dataset.type;

        updateTypeButtons();
        updateCategories();

    });

});


function updateTypeButtons() {

    typeButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.type === typeInput.value
        );

    });

}


// ==========================================
// 12. Update Categories
// ==========================================

function updateCategories() {

    const currentType = typeInput.value;

    categoryInput.innerHTML =
        '<option value="">اختر التصنيف</option>';

    const currentCategories = categories[currentType] || [];

    currentCategories.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category.value;
        option.textContent = category.label;

        categoryInput.appendChild(option);

    });

}

updateCategories();


// ==========================================
// 13. Add New Transaction
// ==========================================

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!databaseReady) {
        alert("قاعدة البيانات لم تجهز بعد");
        return;
    }

    const amount = Number(amountInput.value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("من فضلك أدخل مبلغًا صحيحًا");
        return;
    }

    if (!categoryInput.value) {
        alert("من فضلك اختر التصنيف");
        return;
    }

    if (!dateInput.value) {
        alert("من فضلك اختر التاريخ");
        return;
    }

    const newTransaction = {

        id: crypto.randomUUID(),

        type: typeInput.value,

        amount: amount,

        category: categoryInput.value,

        description: descriptionInput.value.trim(),

        date: dateInput.value

    };

    const oldTransactions = [...transactions];

    transactions.unshift(newTransaction);

    try {

        await saveTransactions();

        renderTransactions();
        updateDashboard();

        closeModal();

    } catch (error) {

        transactions = oldTransactions;

        console.error("Save error:", error);

        alert("حدث خطأ أثناء حفظ المعاملة");

    }

});


// ==========================================
// 14. Display Transactions
// ==========================================

function renderTransactions() {

    transactionsList.innerHTML = "";

    const selectedMonth = monthFilter.value;

    const visibleTransactions = transactions.filter(item =>
        item.date && item.date.startsWith(selectedMonth)
    );

    // لو مفيش معاملات في الشهر المختار
    if (visibleTransactions.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        emptyState.innerHTML = `
            <div class="empty-icon">📊</div>
            <h3>مفيش معاملات في الشهر ده</h3>
            <p>جرّب اختيار شهر تاني أو أضف معاملة جديدة</p>
        `;

        transactionsList.appendChild(emptyState);

        return;
    }

    // عرض المعاملات الموجودة
    visibleTransactions.forEach(function(transaction) {

        const currentCategories = categories[transaction.type] || [];

        const category = currentCategories.find(
            item => item.value === transaction.category
        );

        const categoryName = category
            ? category.label
            : "تصنيف آخر";

        const isIncome = transaction.type === "income";

        const item = document.createElement("div");
        item.className = "transaction-item";

        // Transaction Information
        const info = document.createElement("div");
        info.className = "transaction-info";

        const icon = document.createElement("div");
        icon.className = "transaction-icon";
        icon.textContent = isIncome ? "↗" : "↘";

        const textBox = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent =
            transaction.description || categoryName;

        const subtitle = document.createElement("p");
        subtitle.textContent =
            `${categoryName} • ${transaction.date}`;

        textBox.append(title, subtitle);
        info.append(icon, textBox);

        // Amount and Delete Button
        const details = document.createElement("div");
        details.className = "transaction-details";

        const amount = document.createElement("div");

        amount.className =
            `transaction-amount ${transaction.type}`;

        const sign = isIncome ? "+" : "-";

        amount.textContent =
            `${sign} ${formatMoney(transaction.amount)}`;

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "حذف";

        deleteBtn.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        details.append(amount, deleteBtn);
        item.append(info, details);

        transactionsList.appendChild(item);

    });

}



// ==========================================
// 15. Delete Transaction
// ==========================================

async function deleteTransaction(id) {

    const confirmed = confirm(
        "هل أنت متأكد من حذف هذه المعاملة؟"
    );

    if (!confirmed) return;

    const oldTransactions = [...transactions];

    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    try {

        await saveTransactions();

        renderTransactions();
        updateDashboard();

    } catch (error) {

        transactions = oldTransactions;

        console.error("Delete error:", error);

        alert("تعذر حذف المعاملة");

    }

}


// ==========================================
// 16. Format Egyptian Currency
// ==========================================

function formatMoney(amount) {

    return new Intl.NumberFormat("ar-EG", {

        style: "currency",

        currency: "EGP",

        maximumFractionDigits: 2

    }).format(amount);

}


// ==========================================
// 17. Update Dashboard
// ==========================================


// ==========================================
// Expense Report
// ==========================================

function updateExpenseReport() {

    const selectedMonth = monthFilter.value;

    const monthlyExpenses = transactions.filter(item =>
        item.type === "expense" &&
        item.date &&
        item.date.startsWith(selectedMonth)
    );

    // Calculate total expenses
    const totalExpenses = monthlyExpenses.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );

    chartTotal.textContent = formatMoney(totalExpenses);

    // No expenses
    if (totalExpenses === 0) {

        expenseChart.style.background = "var(--border)";

        expenseLegend.innerHTML = `
            <div class="empty-report">
                لا توجد مصروفات لعرضها
            </div>
        `;

        return;
    }

    // Calculate expenses by category
    const categoryTotals = {};

    monthlyExpenses.forEach(function(item) {

        const category = item.category || "other";

        categoryTotals[category] =
            (categoryTotals[category] || 0) + Number(item.amount);

    });

    const expenseCategories = categories.expense;

    const colors = [
        "#6366f1",
        "#ef4444",
        "#f59e0b",
        "#10b981",
        "#06b6d4",
        "#8b5cf6",
        "#ec4899"
    ];

    const reportItems = Object.entries(categoryTotals).map(
        function([categoryValue, amount]) {

            const category = expenseCategories.find(
                item => item.value === categoryValue
            );

            return {
                name: category ? category.label : "تصنيف آخر",
                amount: amount,
                percentage: (amount / totalExpenses) * 100
            };

        }
    ).sort((a, b) => b.amount - a.amount);

    // Build donut chart
    let currentAngle = 0;

    const gradientParts = reportItems.map(function(item, index) {

        const startAngle = currentAngle;

        currentAngle += item.percentage * 3.6;

        return `${colors[index % colors.length]} ${startAngle}deg ${currentAngle}deg`;

    });

    expenseChart.style.background =
        `conic-gradient(${gradientParts.join(", ")})`;

    // Build legend
   
    // Build legend with progress bars
    expenseLegend.innerHTML = "";

    reportItems.forEach(function(item, index) {

        const color = colors[index % colors.length];

        const legendItem = document.createElement("div");

        legendItem.className = "legend-item";

        legendItem.innerHTML = `
            <div class="legend-details">

                <div class="legend-top">
                    <div class="legend-info">
                        <span class="legend-color"
                            style="background: ${color}">
                        </span>

                        <span class="legend-name">
                            ${item.name}
                        </span>
                    </div>

                    <div class="legend-value">
                        ${formatMoney(item.amount)}
                    </div>
                </div>

                <div class="legend-progress">
                    <div
                        class="legend-progress-fill"
                        style="width: ${item.percentage}%; background: ${color}">
                    </div>
                </div>

                <div class="legend-percent">
                    ${item.percentage.toFixed(1)}% من المصروفات
                </div>

            </div>
        `;

        expenseLegend.appendChild(legendItem);

    });


}

// ==========================================
// Income vs Expenses Chart
// ==========================================

function updateComparisonChart(income, expense) {

    // Find the largest value for chart scaling
    const maxValue = Math.max(income, expense);

    let incomeHeight = 0;
    let expenseHeight = 0;

    if (maxValue > 0) {
        incomeHeight = (income / maxValue) * 100;
        expenseHeight = (expense / maxValue) * 100;
    }

    // Update bar heights
    incomeBar.style.height = incomeHeight + "%";
    expenseBar.style.height = expenseHeight + "%";

    // Update displayed amounts
    comparisonIncomeValue.textContent = formatMoney(income);
    comparisonExpenseValue.textContent = formatMoney(expense);

    // Calculate surplus or deficit
    const difference = income - expense;

    if (difference > 0) {

        comparisonResultLabel.textContent = "الفائض";

        comparisonResultValue.textContent =
            formatMoney(difference);

        comparisonResultValue.style.color = "var(--green)";

    } else if (difference < 0) {

        comparisonResultLabel.textContent = "العجز";

        comparisonResultValue.textContent =
            formatMoney(Math.abs(difference));

        comparisonResultValue.style.color = "var(--red)";

    } else {

        comparisonResultLabel.textContent = "النتيجة";

        comparisonResultValue.textContent =
            formatMoney(0);

        comparisonResultValue.style.color = "var(--green)";

    }

    // Calculate expense ratio
    if (income > 0) {

        const ratio = (expense / income) * 100;

        expenseRatio.textContent =
            `${ratio.toFixed(1)}% من الدخل تم إنفاقه`;

    } else if (expense > 0) {

        expenseRatio.textContent =
            "لا يوجد دخل مسجل لهذا الشهر";

    } else {

        expenseRatio.textContent =
            "لا توجد معاملات مالية لهذا الشهر";

    }

}

function updateDashboard() {

    const selectedMonth = monthFilter.value;

    // Get transactions for selected month
    const monthlyTransactions = transactions.filter(item =>
        item.date && item.date.startsWith(selectedMonth)
    );

    // Calculate monthly income
    const monthlyIncome = monthlyTransactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    // Calculate monthly expenses
    const monthlyExpense = monthlyTransactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    // Monthly balance
    const monthlyBalance = monthlyIncome - monthlyExpense;
    updateComparisonChart(monthlyIncome, monthlyExpense);
    // Load manually entered savings for this month
    const allSavings = JSON.parse(
        localStorage.getItem(SAVINGS_STORAGE_KEY) || "{}"
    );

    const monthlySavings = Number(allSavings[selectedMonth]) || 0;

    // Update the four main dashboard cards
    document.getElementById("balance").textContent =
        formatMoney(monthlyBalance);

    document.getElementById("income").textContent =
        formatMoney(monthlyIncome);

    document.getElementById("expense").textContent =
        formatMoney(monthlyExpense);

    document.getElementById("savings").textContent =
        formatMoney(monthlySavings);

    // Update monthly summary
    monthIncomeElement.textContent =
        formatMoney(monthlyIncome);

    monthExpenseElement.textContent =
        formatMoney(monthlyExpense);

    monthNetElement.textContent =
        formatMoney(monthlyBalance);

    monthNetElement.style.color =
        monthlyBalance >= 0 ? "var(--green)" : "var(--red)";
        updateExpenseReport();
        renderBudgets();
}


// Edit savings manually by clicking the savings amount

// ==========================================
// Monthly Savings Modal
// ==========================================

function openSavingsModal() {

    const selectedMonth = monthFilter.value;

    const allSavings = JSON.parse(
        localStorage.getItem(SAVINGS_STORAGE_KEY) || "{}"
    );

    const currentSavings = Number(allSavings[selectedMonth]) || 0;

    savingsAmountInput.value = currentSavings;

    savingsModal.classList.add("show");

}

function closeSavingsModal() {

    savingsModal.classList.remove("show");
    savingsForm.reset();

}

editSavingsBtn.addEventListener("click", openSavingsModal);

closeSavingsBtn.addEventListener("click", closeSavingsModal);

cancelSavingsBtn.addEventListener("click", closeSavingsModal);

savingsModal.addEventListener("click", function(event) {

    if (event.target === savingsModal) {
        closeSavingsModal();
    }

});

savingsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedMonth = monthFilter.value;

    const newSavings = Number(savingsAmountInput.value);

    if (!Number.isFinite(newSavings) || newSavings < 0) {
        alert("من فضلك أدخل مبلغًا صحيحًا");
        return;
    }

    const allSavings = JSON.parse(
        localStorage.getItem(SAVINGS_STORAGE_KEY) || "{}"
    );

    allSavings[selectedMonth] = newSavings;

    localStorage.setItem(
        SAVINGS_STORAGE_KEY,
        JSON.stringify(allSavings)
    );

    updateDashboard();

    closeSavingsModal();

});


monthFilter.addEventListener("change", function() {
    updateDashboard();
    renderTransactions();
});
// ==========================================
// 18. Theme Toggle
// ==========================================

function updateThemeButton() {

    const isDark = document.body.classList.contains("dark");

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeText.textContent = isDark
        ? "الوضع الفاتح"
        : "الوضع الليلي";

}


function initializeTheme() {

    const savedTheme = localStorage.getItem("masroofy-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    } else if (savedTheme === "light") {
        document.body.classList.remove("dark");
    }

    updateThemeButton();

}


themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "masroofy-theme",
        isDark ? "dark" : "light"
    );

    updateThemeButton();

});


// ==========================================
// 19. Initialize Application
// ==========================================

async function initializeApp() {

    try {

        await openDatabase();

        await migrateOldData();

        transactions = await loadTransactions();

        renderTransactions();
        updateDashboard();

        databaseReady = true;

        console.log("Masroofy is ready!");

    } catch (error) {

        console.error("Application initialization error:", error);

        alert(
            "حدث خطأ أثناء تشغيل البرنامج. افتح Console لمعرفة التفاصيل."
        );

    }

}


// ==========================================
// 20. Start Application
// ==========================================

initializeTheme();

initializeApp();

// ==========================================
// Budget Modal Events
// ==========================================

// Open Budget Modal
addBudgetBtn.addEventListener("click", function() {

    // Fill the list with expense categories only
    budgetCategory.innerHTML =
        '<option value="">اختر التصنيف</option>';

    categories.expense.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category.value;
        option.textContent = category.label;

        budgetCategory.appendChild(option);

    });

    budgetModal.classList.add("show");

});

// Close Budget Modal
function closeBudgetWindow() {

    budgetModal.classList.remove("show");

    budgetForm.reset();

}

closeBudgetModal.addEventListener("click", closeBudgetWindow);

cancelBudgetModal.addEventListener("click", closeBudgetWindow);

budgetModal.addEventListener("click", function(event) {

    if (event.target === budgetModal) {
        closeBudgetWindow();
    }

});

closeBudgetModal.addEventListener("click", closeBudgetWindow);

cancelBudgetModal.addEventListener("click", closeBudgetWindow);

/// ==========================================
// Save Budget Event
// ==========================================

budgetForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const category = budgetCategory.value;
    const amount = Number(budgetAmount.value);

    if (!category || amount <= 0) {
        alert("من فضلك اختر التصنيف وأدخل مبلغًا صحيحًا");
        return;
    }

    const selectedMonth = monthFilter.value;

    const budgets = getBudgets();

    if (!budgets[selectedMonth]) {
        budgets[selectedMonth] = {};
    }

    budgets[selectedMonth][category] = amount;

    saveBudgets(budgets);

    closeBudgetWindow();

    // تحديث الميزانية على الشاشة
    renderBudgets();

});

// ==========================================
// Reports Page Navigation
// ==========================================

const reportsNav = document.getElementById("reportsNav");
const homeNav = document.querySelector(".navigation .nav-link");

const mainContent = document.querySelector(".main-content");
const reportSection = document.getElementById("reportSection");

// Open Reports Page
reportsNav.addEventListener("click", function(event) {

    event.preventDefault();

    mainContent.classList.add("report-mode");
    reportSection.classList.add("active");

    // إزالة اللون الأزرق من كل روابط القائمة
    document.querySelectorAll(".navigation .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // تفعيل التقارير فقط
    reportsNav.classList.add("active");

    updateFinancialReport();

});
// Return to Home Page
homeNav.addEventListener("click", function(event) {

    event.preventDefault();

    // إغلاق وضع التقارير
    mainContent.classList.remove("report-mode");
    reportSection.classList.remove("active");

    // إزالة اللون الأزرق من كل روابط القائمة
    document.querySelectorAll(".navigation .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // تفعيل الرئيسية
    homeNav.classList.add("active");

    // الرجوع لبداية الصفحة
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================================
// Financial Report Calculations
// ==========================================

const reportPeriod = document.getElementById("reportPeriod");
const financialReportContent = document.getElementById("financialReportContent");

// Calculate Financial Report
function updateFinancialReport() {

    const days = Number(reportPeriod.value);

    // تحديد بداية ونهاية الفترة
    const endDate = getToday();

    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (days - 1));

    const startDate =
        `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;

    // الحصول على معاملات الفترة
    const periodTransactions = transactions.filter(item =>
        item.date &&
        item.date >= startDate &&
        item.date <= endDate
    );

    // حساب الدخل
    const totalIncome = periodTransactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    // حساب المصروفات
    const periodExpenses = periodTransactions.filter(
        item => item.type === "expense"
    );

    const totalExpenses = periodExpenses.reduce(
        (sum, item) => sum + Number(item.amount), 0
    );

    // الاحتياجات الأساسية
    const essentialCategories = [
        "food",
        "bills",
        "health",
        "transport"
    ];

    const essentialExpenses = periodExpenses
        .filter(item => essentialCategories.includes(item.category))
        .reduce((sum, item) => sum + Number(item.amount), 0);

    // المصروفات الأخرى
    const otherExpenses = totalExpenses - essentialExpenses;

    // المتبقي من الدخل
    const remaining = totalIncome - totalExpenses;

    // عرض التقرير
    financialReportContent.innerHTML = `
        <div class="financial-report-results">

            <div class="financial-result-card">
                <span>إجمالي الدخل</span>
                <strong>${formatMoney(totalIncome)}</strong>
            </div>

            <div class="financial-result-card">
                <span>إجمالي المصروفات</span>
                <strong>${formatMoney(totalExpenses)}</strong>
            </div>

            <div class="financial-result-card">
                <span>الاحتياجات الأساسية</span>
                <strong>${formatMoney(essentialExpenses)}</strong>
            </div>

            <div class="financial-result-card">
                <span>مصروفات أخرى</span>
                <strong>${formatMoney(otherExpenses)}</strong>
            </div>

            <div class="financial-result-card remaining-card">
                <span>المتبقي من الدخل</span>
                <strong>${formatMoney(remaining)}</strong>
            </div>

        </div>
    `;

}

// تحديث التقرير عند تغيير الفترة
reportPeriod.addEventListener("change", updateFinancialReport);
// ==========================================
// Budget Navigation
// ==========================================

const budgetNav = document.getElementById("budgetNav");

budgetNav.addEventListener("click", function(event) {

    event.preventDefault();

    // إغلاق وضع التقارير
    mainContent.classList.remove("report-mode");
    reportSection.classList.remove("active");

    // تحديث القائمة النشطة
    document.querySelectorAll(".navigation .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    budgetNav.classList.add("active");

    // النزول إلى الميزانية
    document.getElementById("budgetSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
// ==========================================
// Transactions Navigation
// ==========================================

const transactionsNav = document.querySelector(
    'a[href="#transactionsSection"]'
);

transactionsNav.addEventListener("click", function(event) {

    event.preventDefault();

    // إغلاق وضع التقارير
    mainContent.classList.remove("report-mode");
    reportSection.classList.remove("active");

    // تحديث القائمة النشطة
    document.querySelectorAll(".navigation .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    transactionsNav.classList.add("active");

    // النزول إلى قسم المعاملات
    document.getElementById("transactionsSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
// ==========================================
// Mobile Sidebar Menu
// ==========================================

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileSidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

// فتح وإغلاق القائمة
mobileMenuToggle.addEventListener("click", function() {
    mobileSidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
});

// إغلاق القائمة عند الضغط على الخلفية
sidebarOverlay.addEventListener("click", function() {
    mobileSidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
});
// إغلاق القائمة بعد اختيار أي رابط تنقل
document.querySelectorAll(".navigation .nav-link").forEach(link => {
    link.addEventListener("click", function() {
        mobileSidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    });
});

// ==========================================
// PWA - Service Worker Registration
// ==========================================

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./service-worker.js")
            .then((registration) => {
                console.log(
                    "Masroofy PWA is ready:",
                    registration.scope
                );
            })
            .catch((error) => {
                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}
