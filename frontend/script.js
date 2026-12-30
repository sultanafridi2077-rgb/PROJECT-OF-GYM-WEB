

const API = "http://localhost:3000/api";

// MEMBERS PAGE
const memberForm = document.getElementById("memberForm");

if (memberForm) {
    const list = document.getElementById("membersList");
    const message = document.getElementById("memberMessage");

    async function loadMembers() {
        try {
            const response = await fetch(`${API}/members`);
            if (!response.ok) throw new Error("Could not load members");

            const members = await response.json();

            list.innerHTML = "";

            members.forEach(member => {
                list.innerHTML += `
                    <tr>
                        <td>${member.id}</td>
                        <td>${member.name}</td>
                        <td>${member.email}</td>
                        <td>${member.phone || ""}</td>
                    </tr>`;
            });
        } catch (error) {
            message.textContent = error.message;
        }
    }

    memberForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const member = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value
        };

        try {
            const response = await fetch(`${API}/members`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(member)
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            message.textContent = "Member added successfully!";
            memberForm.reset();
            loadMembers();
        } catch (error) {
            message.textContent = error.message;
        }
    });

    loadMembers();
}


// PLANS PAGE
const planForm = document.getElementById("planForm");

if (planForm) {
    const list = document.getElementById("plansList");
    const message = document.getElementById("planMessage");

    async function loadPlans() {
        try {
            const response = await fetch(`${API}/plans`);
            if (!response.ok) throw new Error("Could not load plans");

            const plans = await response.json();

            list.innerHTML = "";

            plans.forEach(plan => {
                list.innerHTML += `
                    <tr>
                        <td>${plan.id}</td>
                        <td>${plan.plan_name}</td>
                        <td>${plan.duration} days</td>
                        <td>${plan.price}</td>
                    </tr>`;
            });
        } catch (error) {
            message.textContent = error.message;
        }
    }

    planForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const plan = {
            plan_name: document.getElementById("planName").value,
            duration: Number(document.getElementById("duration").value),
            price: Number(document.getElementById("price").value)
        };

        try {
            const response = await fetch(`${API}/plans`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(plan)
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            message.textContent = "Plan added successfully!";
            planForm.reset();
            loadPlans();
        } catch (error) {
            message.textContent = error.message;
        }
    });

    loadPlans();
}


// MEMBERSHIPS PAGE
const membershipForm = document.getElementById("membershipForm");

if (membershipForm) {
    const list = document.getElementById("membershipsList");
    const message = document.getElementById("membershipMessage");

    async function loadMemberships() {
        try {
            const response = await fetch(`${API}/memberships`);
            if (!response.ok) throw new Error("Could not load memberships");

            const memberships = await response.json();

            list.innerHTML = "";

            memberships.forEach(item => {
                list.innerHTML += `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.member_name || item.member_id}</td>
                        <td>${item.plan_name || item.plan_id}</td>
                        <td>${item.start_date || ""}</td>
                        <td>${item.end_date || ""}</td>
                    </tr>`;
            });
        } catch (error) {
            message.textContent = error.message;
        }
    }

    membershipForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const membership = {
            member_id: Number(document.getElementById("memberId").value),
            plan_id: Number(document.getElementById("planId").value),
            start_date: document.getElementById("startDate").value || null,
            end_date: document.getElementById("endDate").value || null
        };

        try {
            const response = await fetch(`${API}/memberships`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(membership)
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            message.textContent = "Membership created successfully!";
            membershipForm.reset();
            loadMemberships();
        } catch (error) {
            message.textContent = error.message;
        }
    });

    loadMemberships();
}


// PAYMENTS PAGE
const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {
    const list = document.getElementById("paymentsList");
    const message = document.getElementById("paymentMessage");

    async function loadPayments() {
        try {
            const response = await fetch(`${API}/payments`);
            if (!response.ok) throw new Error("Could not load payments");

            const payments = await response.json();

            list.innerHTML = "";

            payments.forEach(payment => {
                list.innerHTML += `
                    <tr>
                        <td>${payment.id}</td>
                        <td>${payment.membership_id}</td>
                        <td>${payment.amount}</td>
                        <td>${payment.payment_date || ""}</td>
                        <td>${payment.status}</td>
                    </tr>`;
            });
        } catch (error) {
            message.textContent = error.message;
        }
    }

    paymentForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const payment = {
            membership_id: Number(document.getElementById("paymentMembershipId").value),
            amount: Number(document.getElementById("amount").value),
            status: document.getElementById("paymentStatus").value
        };

        try {
            const response = await fetch(`${API}/payments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payment)
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            message.textContent = "Payment added successfully!";
            paymentForm.reset();
            loadPayments();
        } catch (error) {
            message.textContent = error.message;
        }
    });

    loadPayments();
}
