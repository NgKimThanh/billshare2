import './style.css'
import { createIcons, Plus, Share2, Download, QrCode, X, Check } from 'lucide'
import Sharing from 'vanilla-sharing'

// Initialize icons
createIcons({
  icons: { Plus, Share2, Download, QrCode, X, Check }
})

// State Management
const state = {
  totalAmount: 0,
  rounding: 0,
  friends: [], // Array of names
}

// Selectors
const inputScreen = document.getElementById('input-screen')
const resultScreen = document.getElementById('result-screen')
const totalAmountInput = document.getElementById('total-amount')
const friendNameInput = document.getElementById('friend-name')
const addFriendBtn = document.getElementById('add-friend-btn')
const friendsListContainer = document.getElementById('friends-list')
const liveBreakdown = document.getElementById('live-breakdown')
const breakdownItems = document.getElementById('breakdown-items')
const confirmBtn = document.getElementById('confirm-btn')
const roundingBtns = document.querySelectorAll('.rounding-btn')

// Event Listeners
totalAmountInput.addEventListener('input', (e) => {
  state.totalAmount = parseFloat(e.target.value) || 0
  updateUI()
})

roundingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    roundingBtns.forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    state.rounding = parseInt(btn.dataset.value)
    updateUI()
  })
})

addFriendBtn.addEventListener('click', addFriend)
friendNameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addFriend()
})

function addFriend() {
  const name = friendNameInput.value.trim()
  if (name && !state.friends.includes(name)) {
    state.friends.push(name)
    friendNameInput.value = ''
    updateUI()
  }
}

function removeFriend(name) {
  state.friends = state.friends.filter(f => f !== name)
  updateUI()
}

// Logic
function calculateShares() {
  if (state.friends.length === 0) return []

  const baseShare = state.totalAmount / state.friends.length
  let shares = state.friends.map(name => ({
    name,
    amount: baseShare
  }))

  if (state.rounding > 0) {
    // Round each share UP to the nearest rounding unit
    shares = shares.map(s => ({
      ...s,
      amount: Math.ceil(s.amount / state.rounding) * state.rounding
    }))
  }

  return shares
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)
}

// UI Updates
function updateUI() {
  // Update Friends Chips
  friendsListContainer.innerHTML = ''
  state.friends.forEach(name => {
    const chip = document.createElement('div')
    chip.className = 'chip'
    chip.innerHTML = `
      ${name}
      <span class="chip-remove" data-name="${name}">
        <i data-lucide="x" style="width:14px;height:14px;"></i>
      </span>
    `
    friendsListContainer.appendChild(chip)
  })

  // Re-init icons for chips
  createIcons({ icons: { X } })

  // Attach delete events
  document.querySelectorAll('.chip-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFriend(btn.dataset.name))
  })

  // Update Live Breakdown
  const shares = calculateShares()
  if (shares.length > 0 && state.totalAmount > 0) {
    liveBreakdown.style.display = 'block'
    breakdownItems.innerHTML = shares.map(s => `
      <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid #eee;">
        <span>${s.name}</span>
        <span style="font-weight:600;">${formatCurrency(s.amount)}</span>
      </div>
    `).join('')
  } else {
    liveBreakdown.style.display = 'none'
  }
}

// Navigation to Results
confirmBtn.addEventListener('click', () => {
  if (state.totalAmount <= 0 || state.friends.length === 0) {
    alert('Vui lòng nhập số tiền và ít nhất 1 người bạn.')
    return
  }

  showResultScreen()
})

function showResultScreen() {
  inputScreen.style.display = 'none'
  resultScreen.style.display = 'block'

  const shares = calculateShares()
  const totalRounded = shares.reduce((acc, s) => acc + s.amount, 0)

  document.getElementById('res-total').innerText = formatCurrency(state.totalAmount)
  document.getElementById('res-people').innerText = state.friends.length
  document.getElementById('res-avg').innerText = formatCurrency(totalRounded / state.friends.length)
  document.getElementById('res-date').innerText = new Date().toLocaleDateString('vi-VN')

  const tableBody = document.getElementById('result-table-body')
  tableBody.innerHTML = shares.map(s => `
    <tr>
      <td>
        <div class="member-info">
          <div class="avatar">${s.name.charAt(0).toUpperCase()}</div>
          <span>${s.name}</span>
        </div>
      </td>
      <td style="font-weight:600;">${formatCurrency(s.amount)}</td>
      <td><span class="badge" style="background: #FFF3E0; color: #E65100;">Chưa trả</span></td>
    </tr>
  `).join('')
}

// Share Logic
document.getElementById('share-btn').addEventListener('click', () => {
  const currentUrl = window.location.href
  const text = `BillShare - Tổng bill: ${formatCurrency(state.totalAmount)}. Chia cho ${state.friends.length} người.`

  Sharing.facebook({
    url: currentUrl,
  }) || alert('Liên kết đã được sao chép vào clipboard!')

  // For actual link copying
  navigator.clipboard.writeText(currentUrl)
})

document.getElementById('download-btn').addEventListener('click', () => {
  const shares = calculateShares()
  let text = `BillShare - Kết quả chia tiền\n`
  text += `Ngày: ${new Date().toLocaleDateString('vi-VN')}\n`
  text += `Tổng bill: ${formatCurrency(state.totalAmount)}\n`
  text += `Số người: ${state.friends.length}\n`
  text += `--------------------------\n`
  shares.forEach(s => {
    text += `${s.name}: ${formatCurrency(s.amount)}\n`
  })
  text += `--------------------------\n`
  text += `Cảm ơn bạn đã sử dụng BillShare!`

  const blob = new Blob([text], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `BillShare_${new Date().toISOString().slice(0, 10)}.txt`
  a.click()
  URL.revokeObjectURL(url)
})

document.getElementById('back-btn').addEventListener('click', () => {
  resultScreen.style.display = 'none'
  inputScreen.style.display = 'block'
})

// QR Logic
const qrModal = document.getElementById('qr-modal')
const qrContainer = document.getElementById('qrcode-container')
const closeQRBtn = document.getElementById('close-modal')

document.getElementById('pay-qr-btn').addEventListener('click', () => {
  // For demo, we just use the first person's share or a total
  const firstShare = calculateShares()[0]
  if (!firstShare) return

  const amount = firstShare.amount
  const content = `BillShare - ${firstShare.name}`

  // VietQR URL structure (Demo values)
  const bankId = 'MB'
  const accountNo = '0331000123456'
  const template = 'compact'
  const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?amount=${amount}&addInfo=${encodeURIComponent(content)}`

  qrContainer.innerHTML = `<img src="${qrUrl}" alt="VietQR">`
  document.getElementById('qr-name').innerText = `Người nhận: Nguyễn Văn A`
  document.getElementById('qr-amount').innerText = formatCurrency(amount)
  qrModal.classList.add('active')
})

closeQRBtn.addEventListener('click', () => {
  qrModal.classList.remove('active')
})
