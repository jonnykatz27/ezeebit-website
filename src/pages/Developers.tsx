import { useState } from 'react'
import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import {
  Code, ExternalLink, Copy,
  Terminal, Webhook, Key, Shield, ShieldCheck, Zap, CheckCircle,
  Globe, Database, Wallet, Send, Store,
  Fingerprint, Users
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import DevelopersHeroVisual from '../components/hero/DevelopersHeroVisual'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'
import { FSCA } from '../lib/solutions'

const DOCS = 'https://docs.ezeebit.com'

/** A code sample: a fixed-height block that scrolls both ways, so a long sample never stretches the page. */
const CODE = 'h-[260px] lg:h-[340px] overflow-auto whitespace-pre text-left bg-neutral-900 p-3 rounded text-xs lg:text-[13px] leading-relaxed'

const Developers = () => {
  const [activeTab, setActiveTab] = useState('new-order')
  const [environment, setEnvironment] = useState<'live' | 'uat'>('uat')
  const [copiedCode, setCopiedCode] = useState('')
  // Which of the request's two samples shows: the raw call, or the JavaScript
  const [lang, setLang] = useState<'curl' | 'javascript'>('curl')

  const baseUrls = {
    live: 'https://api.ezeebit.com/open/api/v1',
    uat: 'https://uat-api.ezeebit.com/open/api/v1'
  }

  // Where the paymentLink we return points, per environment.
  const checkoutHosts = {
    live: 'https://payment.ezeebit.com',
    uat: 'https://uat-payment.ezeebit.com'
  }

  const apiEndpoints = {
    'new-order': {
      title: 'New Order',
      product: 'Payment Gateway',
      inbound: false,
      method: 'POST',
      endpoint: '/newOrder',
      docs: `${DOCS}/payment-gateway/new-order`,
      description: 'Create a payment order and get the hosted checkout link to send your customer to.',
      curl: `curl -X POST ${baseUrls[environment]}/newOrder \\
  -H "Content-Type: application/json" \\
  -H "Ezeebit-Certificate-SN: YOUR_API_KEY" \\
  -H "Ezeebit-Timestamp: 1624459200000" \\
  -H "Ezeebit-Nonce: 550e8400e29b41d4a716446655440000" \\
  -H "Ezeebit-Signature: A1B2C3D4E5F6..." \\
  -d '{
    "amount": 20.00,
    "tradeOrderNo": "1717581234-595333",
    "storeNumber": "635428229",
    "webHookUrl": "https://yoursite.com/webhooks/ezeebit",
    "redirectUrl": "https://yoursite.com/order/complete"
  }'`,
      javascript: `// New Order - JavaScript/Node.js
const body = {
  amount: 20.00,
  tradeOrderNo: '1717581234-595333', // must be unique - a repeat returns 10010
  storeNumber: '635428229',
  webHookUrl: 'https://yoursite.com/webhooks/ezeebit',
  redirectUrl: 'https://yoursite.com/order/complete'
}

const { headers, rawBody } = signedHeaders(body)

const res = await fetch('${baseUrls[environment]}/newOrder', {
  method: 'POST',
  headers,
  body: rawBody
})

const { code, msg, data } = await res.json()
if (code !== 200) throw new Error(msg)

// Keep the payId - it is what you query the order with.
await saveOrder({ payId: data.payId })
redirect(data.paymentLink)`,
      response: `{
  "code": 200,
  "msg": "success",
  "data": {
    "payId": "656908f833d54bee9b83db467741694e",
    "paymentLink": "${checkoutHosts[environment]}/pay/656908f8...",
    "currency": "ZAR",
    "amount": "20.00"
  }
}`
    },
    'query-order': {
      title: 'Query Order',
      product: 'Payment Gateway',
      inbound: false,
      method: 'POST',
      endpoint: '/queryOrder',
      docs: `${DOCS}/payment-gateway/query-order`,
      description: 'Read the current state of one order by payId. Treat the webhook as the fast path and this as the source of truth.',
      curl: `curl -X POST ${baseUrls[environment]}/queryOrder \\
  -H "Content-Type: application/json" \\
  -H "Ezeebit-Certificate-SN: YOUR_API_KEY" \\
  -H "Ezeebit-Timestamp: 1624459200000" \\
  -H "Ezeebit-Nonce: 550e8400e29b41d4a716446655440000" \\
  -H "Ezeebit-Signature: A1B2C3D4E5F6..." \\
  -d '{
    "payId": "656908f833d54bee9b83db467741694e"
  }'`,
      javascript: `// Query Order - JavaScript/Node.js
// Note: you query by payId, not by your own tradeOrderNo.
const body = { payId: '656908f833d54bee9b83db467741694e' }

const { headers, rawBody } = signedHeaders(body)

const res = await fetch('${baseUrls[environment]}/queryOrder', {
  method: 'POST',
  headers,
  body: rawBody
})

const { code, msg, data } = await res.json()
if (code !== 200) throw new Error(msg) // 10009 = no order matches this payId

// initial | pending | success | invalid | expired
if (data.status === 'success') {
  await fulfil(data.tradeOrderNo, data.payInfo.txHash)
}`,
      response: `{
  "code": 200,
  "msg": "success",
  "data": {
    "payId": "b94a16a59d9c41a19e2aad8a925a7aa4",
    "tradeOrderNo": "EB-00018",
    "status": "success",
    "currency": "ZAR",
    "amount": "17.17",
    "createTime": 1772806863563,
    "payInfo": {
      "paySymbol": "USDT",
      "gateway": "Bsc",
      "payAmount": "1.04390000",
      "txHash": "0xb4e2ea9c463f9e2062e8cf0d7f38...",
      "fromAddress": "0x9030d15e4dc3520421cd55c7b6...",
      "matchType": "AmountMatch"
    }
  }
}`
    },
    'payout-order': {
      title: 'Payout Order',
      product: 'Payout Gateway',
      inbound: false,
      method: 'POST',
      endpoint: '/consumerPayout/newOrder',
      docs: `${DOCS}/payout-gateway/new-order`,
      description: 'Create a consumer payout order. We reserve the fiat and return a link your customer completes themselves.',
      curl: `curl -X POST ${baseUrls[environment]}/consumerPayout/newOrder \\
  -H "Content-Type: application/json" \\
  -H "Ezeebit-Certificate-SN: YOUR_API_KEY" \\
  -H "Ezeebit-Timestamp: 1624459200000" \\
  -H "Ezeebit-Nonce: 550e8400e29b41d4a716446655440000" \\
  -H "Ezeebit-Signature: A1B2C3D4E5F6..." \\
  -d '{
    "storeNum": "ST0001482",
    "fiatAmount": 1500.00,
    "fiatCurrency": "ZAR",
    "externalReference": "PAYOUT-88213",
    "redirectUrl": "https://yoursite.com/payout/done",
    "webhookUrl": "https://yoursite.com/webhooks/payouts"
  }'`,
      javascript: `// Payout Order - JavaScript/Node.js
// Heads up: this product uses storeNum and fiatAmount,
// where the Payment Gateway uses storeNumber and amount.
const body = {
  storeNum: 'ST0001482',
  fiatAmount: 1500.00,
  fiatCurrency: 'ZAR',
  externalReference: 'PAYOUT-88213',
  redirectUrl: 'https://yoursite.com/payout/done',
  webhookUrl: 'https://yoursite.com/webhooks/payouts'
}

const { headers, rawBody } = signedHeaders(body)

const res = await fetch('${baseUrls[environment]}/consumerPayout/newOrder', {
  method: 'POST',
  headers,
  body: rawBody
})

const { code, msg, data } = await res.json()
if (code !== 200) throw new Error(msg) // 10086 = insufficient balance

// The handoff token lives 5 minutes - redirect promptly.
redirect(data.payoutUrl)`,
      response: `{
  "code": 200,
  "msg": "success",
  "data": {
    "orderNo": "PO2026082600001482",
    "payoutUrl": "https://payout.ezeebit.com/payout?t=eyJhbGciOi...",
    "expiresAt": 1756112400000,
    "redirectUrl": "https://yoursite.com/payout/done",
    "storeNum": "ST0001482",
    "subMerchantNum": "SM0043",
    "walletAddress": null,
    "externalUserId": null
  }
}`
    },
    'list-wallets': {
      title: 'List Wallets',
      product: 'Wallets',
      inbound: false,
      method: 'POST',
      endpoint: '/merchant/wallet/list',
      docs: `${DOCS}/wallets-and-withdrawal/list-wallets`,
      description: 'List the FIAT and USDT wallets for the authenticated merchant, and the walletId values every other wallet call needs.',
      curl: `curl -X POST ${baseUrls[environment]}/merchant/wallet/list \\
  -H "Content-Type: application/json" \\
  -H "Ezeebit-Certificate-SN: YOUR_API_KEY" \\
  -H "Ezeebit-Timestamp: 1624459200000" \\
  -H "Ezeebit-Nonce: 550e8400e29b41d4a716446655440000" \\
  -H "Ezeebit-Signature: A1B2C3D4E5F6..." \\
  -d '{}'`,
      javascript: `// List Wallets - JavaScript/Node.js
// No fields required, but the empty body is still signed.
const { headers, rawBody } = signedHeaders({})

const res = await fetch('${baseUrls[environment]}/merchant/wallet/list', {
  method: 'POST',
  headers,
  body: rawBody
})

const { code, msg, data } = await res.json()
if (code !== 200) throw new Error(msg)

// data is the array itself. Balances are strings -
// parse them as decimals, never as floats.
for (const wallet of data) {
  console.log(wallet.type, wallet.currency, wallet.balance)
}`,
      response: `{
  "code": 200,
  "msg": "success",
  "data": [
    {
      "walletId": "9865391b-3f2a-4a2b-8c3d-abcdef123456",
      "type": "FIAT",
      "currency": "ZAR",
      "balance": "1200.00"
    },
    {
      "walletId": "9864fa36-7e1c-4d9e-a1b2-987654321fed",
      "type": "CRYPTO",
      "currency": "USDT",
      "balance": "125.50"
    }
  ]
}`
    },
    'create-store': {
      title: 'Create Store',
      product: 'Merchant',
      inbound: false,
      method: 'POST',
      endpoint: '/store/add',
      docs: `${DOCS}/merchant/create-store`,
      description: 'Create a store under a sub-merchant. Orders and payouts are always created against a store number.',
      curl: `curl -X POST ${baseUrls[environment]}/store/add \\
  -H "Content-Type: application/json" \\
  -H "Ezeebit-Certificate-SN: YOUR_API_KEY" \\
  -H "Ezeebit-Timestamp: 1624459200000" \\
  -H "Ezeebit-Nonce: 550e8400e29b41d4a716446655440000" \\
  -H "Ezeebit-Signature: A1B2C3D4E5F6..." \\
  -d '{
    "storeName": "My Crypto Store",
    "physicalAddress": "12 Long Street, Cape Town",
    "phoneNumber": "3111145",
    "email": "store.manager@yoursite.com",
    "feeAndTaxId": "c87522a0355b41788f2dbab17dcc97e2",
    "subMerchantNum": "9706541042"
  }'`,
      javascript: `// Create Store - JavaScript/Node.js
const body = {
  storeName: 'My Crypto Store',
  physicalAddress: '12 Long Street, Cape Town',
  phoneNumber: '3111145',
  email: 'store.manager@yoursite.com',
  // Get this from /feeAndTax/query first - it is required.
  feeAndTaxId: 'c87522a0355b41788f2dbab17dcc97e2',
  subMerchantNum: '9706541042'
}

const { headers, rawBody } = signedHeaders(body)

const res = await fetch('${baseUrls[environment]}/store/add', {
  method: 'POST',
  headers,
  body: rawBody
})

const { code, msg, data } = await res.json()
if (code !== 200) throw new Error(msg) // 10011 = duplicate store name

// data is simply true. Read the new store number back
// from /store/query or the Merchant Portal.
console.log('Store created:', data)`,
      response: `{
  "code": 200,
  "msg": "success",
  "data": true
}`
    },
    'order-webhook': {
      title: 'Order Webhook',
      product: 'Webhooks',
      inbound: true,
      method: 'POST',
      endpoint: 'your webHookUrl',
      docs: `${DOCS}/payment-gateway/order-webhooks`,
      description: 'A signed notification we POST to your webHookUrl on every status change. Payout and withdrawal webhooks work the same way \u2014 an unverified callback is not proof of payment.',
      curl: `POST /webhooks/ezeebit HTTP/1.1
Host: yoursite.com
Content-Type: application/json
Ezeebit-Timestamp: 1784878207800
Ezeebit-Nonce: 550e8400e29b41d4a716446655440000
Ezeebit-Certificate-SN: YOUR_API_KEY
Ezeebit-Signature: <base64 SHA256withRSA>

<JSON payload \u2014 shown on the right>`,
      javascript: `// Order Webhook - verify it before you trust it
import crypto from 'node:crypto'

// Note the asymmetry: you sign requests with HMAC-SHA512,
// we sign webhooks with SHA256withRSA. Fetch the public key
// from POST /certificates, keyed by Ezeebit-Certificate-SN.
app.post(
  '/webhooks/ezeebit',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    // Verify the raw bytes - re-serialising the JSON breaks the signature.
    const rawBody = req.body.toString('utf8')
    const timestamp = req.headers['ezeebit-timestamp']
    const nonce = req.headers['ezeebit-nonce']
    const signature = req.headers['ezeebit-signature']

    const signed = timestamp + '\\n' + nonce + '\\n' + rawBody + '\\n'

    const verified = crypto
      .createVerify('RSA-SHA256')
      .update(signed, 'utf8')
      .verify(ezeebitPublicKey, Buffer.from(signature, 'base64'))

    if (!verified) return res.sendStatus(400)

    // Ack fast, process after. Deliveries retry and can arrive
    // twice, so deduplicate on payId and stay idempotent.
    res.sendStatus(200)

    const { data } = JSON.parse(rawBody)
    // initial | pending | success | invalid | expired
    if (data.status === 'success') void fulfil(data.tradeOrderNo)
  }
)`,
      response: `{
  "id": "b176563a2a2b4a08a5d250e6f6c8d9d7",
  "type": "PAY",
  "status": "success",
  "data": {
    "payId": "b176563a2a2b4a08a5d250e6f6c8d9d7",
    "tradeOrderNo": "EB-000093",
    "status": "success",
    "currency": "ZAR",
    "amount": "16.50",
    "createTime": 1784878061704,
    "payInfo": {
      "paySymbol": "USDT",
      "payAmount": "1.00400000",
      "gateway": "Bsc",
      "txHash": "0x968082ff67a02bff15b...",
      "matchType": "AmountMatch",
      "receivedLegalAmount": "16.50",
      "differenceLegalAmount": "0",
      "paymentDiscrepancyReason": "no_discrepancy"
    }
  }
}`
    }
  }



  const products = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Payment Gateway",
      count: "3 endpoints",
      description: "Hosted checkout, hedged on arrival, settled to your bank the same day.",
      href: `${DOCS}/payment-gateway/overview`
    },
    {
      icon: <Send className="w-6 h-6" />,
      title: "Payout Gateway",
      count: "3 endpoints",
      description: "Pay customers out in crypto from your fiat balance, completed in our widget.",
      href: `${DOCS}/payout-gateway/overview`
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Wallets & Withdrawal",
      count: "13 endpoints",
      description: "Balances, ledger, ZAR and USDT conversion, fiat and crypto withdrawals.",
      href: `${DOCS}/wallets-and-withdrawal/overview`
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Customer Accounts",
      count: "5 endpoints",
      description: "A USDT wallet for each of your customers, with deposit addresses on four networks, a ledger, and transfers.",
      href: `${DOCS}/customer-accounts/overview`
    },
    {
      icon: <Store className="w-6 h-6" />,
      title: "Merchant & Stores",
      count: "8 endpoints",
      description: "Sub-merchants, stores, fees and taxes, transaction history.",
      href: `${DOCS}/merchant/overview`
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Services",
      count: "2 endpoints",
      description: "Settlement quotes and payer address screening.",
      href: `${DOCS}/services/screen-payer-address`
    }
  ]

  const quickStartSteps = [
    {
      title: "Create an API key",
      description: "Save the secret key when it is shown. You cannot retrieve it later.",
      icon: <Key className="w-6 h-6" />
    },
    {
      title: "Get a store number",
      description: "Every order is created against a store.",
      icon: <Store className="w-6 h-6" />
    },
    {
      title: "Sign your request",
      description: "HMAC-SHA512 over the timestamp, nonce and body.",
      icon: <Fingerprint className="w-6 h-6" />
    },
    {
      title: "Create an order",
      description: "POST /newOrder, then redirect to the paymentLink.",
      icon: <Code className="w-6 h-6" />
    },
    {
      title: "Verify the webhook",
      description: "Check the RSA signature before treating it as payment.",
      icon: <Webhook className="w-6 h-6" />
    }
  ]




  const supportedAssets = [
    { name: 'Bitcoin', symbol: 'BTC', network: 'Mainnet', asset: 'BTC', description: 'Bitcoin network', logo: '/btc-logo.svg' },
    { name: 'Ethereum', symbol: 'ETH', network: 'ERC20', asset: 'ETH', description: 'Ethereum network', logo: '/eth-logo.svg' },
    { name: 'Tether', symbol: 'USDT', network: 'ERC20 | TRC20 | BEP20 | SPL', asset: 'USDT', description: 'USD-backed stablecoin', logo: '/usdt-round.svg' },
    { name: 'Binance Coin', symbol: 'BNB', network: 'BEP20', asset: 'BNB', description: 'Binance Smart Chain', logo: '/bnb-logo.svg' },
    { name: 'USD Coin', symbol: 'USDC', network: 'ERC20 | SPL', asset: 'USDC', description: 'USD-backed stablecoin', logo: '/usdc-logo.svg' },
    { name: 'PAX Gold', symbol: 'PAXG', network: 'ERC20', asset: 'PAXG', description: 'Gold-backed token', logo: '/paxg-logo.svg' },
    { name: 'Dai', symbol: 'DAI', network: 'BEP20', asset: 'DAI', description: 'Decentralized stablecoin', logo: '/dai-logo.svg' },
    { name: 'ZARP', symbol: 'ZARP', network: 'ERC20 | SPL', asset: 'ZARP', description: 'Rand-backed stablecoin', logo: '/zarp-logo.png' },
    { name: 'ZARU', symbol: 'ZARU', network: 'ERC20 | SPL', asset: 'ZARU', description: 'Rand-backed stablecoin', logo: '/zaru-logo.png' }
  ]

  const currentEndpoint = apiEndpoints[activeTab as keyof typeof apiEndpoints]

  const copyCode = async (code: string, tab: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = code
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }
      setCopiedCode(tab)
      setTimeout(() => setCopiedCode(''), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
      // Say so on the button too, so a failed copy is not mistaken for a working one
      setCopiedCode(`failed-${tab}`)
      setTimeout(() => setCopiedCode(''), 3000)
    }
  }

  const copyLabel = (tab: 'request' | 'response') =>
    copiedCode === tab ? 'Copied!' : copiedCode === `failed-${tab}` ? 'Copy failed' : 'Copy'


  return (
    <>
      <SEO
        title="Developer API for crypto payments and payouts"
        description="The Ezeebit API for crypto payments, stablecoin payouts, wallets, and customer accounts. Signed REST requests, hosted checkout, and signed webhooks."
        canonicalUrl="/developers"
        crumbs={[{ name: 'Developer API', path: '/developers' }]}
      />
      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden -mt-20"
    >
      {/* Hero Section */}
      <PageHero
        kicker="Developers"
        title="Build on the"
        accent="Ezeebit API."
        description="Accept crypto, hold and convert balances, and pay your customers out, all from one API and one set of credentials."
        actions={
          <>
          <a href="https://merchant.ezeebit.com/#/signup" target="_blank" rel="noopener noreferrer" className={HERO_PRIMARY}>
            Get started free
            <Key className="w-5 h-5 ml-2" />
            <NewTab />
          </a>
          <a href={DOCS} target="_blank" rel="noopener noreferrer" className={HERO_SECONDARY}>
            Full documentation
            <ExternalLink className="w-5 h-5 ml-2" />
            <NewTab />
          </a>
          </>
        }
        trust={[
          { icon: <ShieldCheck aria-hidden="true" />, label: FSCA },
          { icon: <CheckCircle />, label: 'Signed REST API' },
          { icon: <CheckCircle />, label: 'HMAC-SHA512' },
          { icon: <CheckCircle />, label: 'Signed webhooks' },
        ]}
        visual={<DevelopersHeroVisual environment={environment} baseUrl={baseUrls[environment]} checkoutHost={checkoutHosts[environment]} />}
      >
        {/* A choice, so a pill; the selected one is Ezeebit Blue like every other selected tab, and the dot beside each name says which is test and which is live */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
          <span id="environment-label" className="text-sm font-medium text-neutral-300">Environment:</span>
          <div role="group" aria-labelledby="environment-label" className="flex bg-white/5 border border-white/10 rounded-full p-1">
            {([['uat', 'UAT (Testing)', 'bg-warning-400'], ['live', 'Live (Production)', 'bg-success-400']] as const).map(([env, label, dot]) => (
              <button
                key={env}
                type="button"
                aria-pressed={environment === env}
                onClick={() => setEnvironment(env)}
                className={`flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                  environment === env ? 'bg-primary-500 text-white' : 'text-neutral-300 hover:text-white'
                }`}
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot}`} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </PageHero>

      {/* Quick Start */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div
            className="section-head"
          >
            <h2 className="section-title">
              Quick start guide
            </h2>
            <p className="section-lead">
              From an empty portal account to a verified payment notification.
            </p>
          </div>

          {/* A row each on a phone, the icon beside the step; five across on a wide screen */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-8">
            {quickStartSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex items-start gap-4 text-left lg:block lg:text-center"
              >
                <div className="w-11 h-11 lg:w-12 lg:h-12 shrink-0 bg-neutral-950 rounded-xl flex items-center justify-center lg:mx-auto lg:mb-4 text-primary-400 [&_svg]:w-5 [&_svg]:h-5 lg:[&_svg]:w-6 lg:[&_svg]:h-6">
                  {step.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold tracking-[0.14em] text-primary-600 mb-1 lg:mb-2">STEP {index + 1}</div>
                  <h3 className="text-base lg:text-lg font-semibold text-neutral-900 mb-1 lg:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div
            className="section-head"
          >
            <h2 className="section-title">
              One API, six surfaces
            </h2>
            <p className="section-lead">
              Thirty-four endpoints, one integration.
            </p>
            <p className="text-neutral-600 mt-3">
              Running pay-ins and payouts for a platform or a gateway?{' '}
              <Link to="/platforms" className="text-primary-600 font-semibold hover:underline">See how it works for platforms</Link>
            </p>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-8">
            {products.map((product) => (
              <a
                key={product.title}
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card relative flex items-start gap-3.5 p-4 text-left lg:block lg:p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 will-change-transform group"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 shrink-0 bg-neutral-950 rounded-xl flex items-center justify-center text-primary-400 lg:mb-4 [&_svg]:w-5 [&_svg]:h-5 lg:[&_svg]:w-6 lg:[&_svg]:h-6">
                  {product.icon}
                </div>
                <span className="absolute right-4 top-4 lg:right-6 lg:top-6 text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded">
                  {product.count}
                </span>
                <div className="min-w-0">
                  <h3 className="pr-24 lg:pr-0 text-base lg:text-xl font-semibold text-neutral-900 mb-1 lg:mb-3 flex items-center">
                    {product.title}
                    <ExternalLink className="w-4 h-4 ml-2 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm lg:text-base text-neutral-600">
                    {product.description}
                  </p>
                </div>
                <NewTab />
              </a>
            ))}

          </div>
        </div>
      </section>

      {/* API Examples */}
      <section className="py-8 lg:py-24 bg-white">
        <div className="container-custom">
          <div className="section-head">
            <h2 className="section-title">
              API examples
            </h2>
            <p className="section-lead">
              One call from each product area, plus the webhook we send back to you.
            </p>
          </div>

          {/* Endpoint Tabs */}
          {/* Three across and two rows on a phone, so no endpoint sits past the edge; one pill row from sm up */}
          <div className="flex justify-center mb-6 lg:mb-8">
            <div role="group" aria-label="API endpoint" className="grid w-full max-w-md grid-cols-3 gap-1 rounded-3xl bg-neutral-950 p-1 sm:flex sm:w-auto sm:max-w-full sm:rounded-full sm:overflow-x-auto sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden">
              {Object.entries(apiEndpoints).map(([key, endpoint]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeTab === key}
                  onClick={() => setActiveTab(key)}
                  className={`min-h-[44px] rounded-full px-2 sm:px-3.5 lg:px-5 text-center text-sm font-semibold leading-tight sm:whitespace-nowrap transition-colors ${
                    activeTab === key
                      ? 'bg-primary-500 text-white'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {endpoint.title}
                </button>
              ))}
            </div>
          </div>

          {/* Code Examples */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 mb-4 lg:mb-6">
              <span className="px-2 py-1 bg-success-700 text-white rounded text-xs font-medium">
                {currentEndpoint.method}
              </span>
              <code className="text-sm font-mono text-neutral-700 bg-neutral-50 border border-neutral-200 px-3 py-1 rounded break-all">
                {currentEndpoint.endpoint}
              </code>
              <span className="text-xs text-neutral-500 bg-neutral-100 px-2 py-1 rounded">
                {currentEndpoint.product}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
              {/* Request: one sample at a time, in a block that scrolls instead of growing */}
              <div className="card p-0 overflow-hidden min-w-0 bg-neutral-800">
                <div className="text-white p-3 lg:p-4 min-w-0 h-full">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Terminal className="w-5 h-5 shrink-0 text-neutral-400" />
                      <span className="text-neutral-300 text-sm">
                        {currentEndpoint.inbound ? 'From Ezeebit' : 'Request'}
                      </span>
                      <div className="ml-1 flex rounded-full bg-neutral-900 p-0.5">
                        {([['curl', currentEndpoint.inbound ? 'Raw' : 'cURL'], ['javascript', 'JavaScript']] as const).map(([key, label]) => (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={lang === key}
                            onClick={() => setLang(key)}
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${lang === key ? 'bg-primary-500 text-white' : 'text-neutral-400 hover:text-white'}`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`${copyLabel('request')} ${currentEndpoint.inbound ? 'raw payload' : 'request'}`}
                      onClick={() => copyCode(currentEndpoint[lang], 'request')}
                      className="flex min-h-[44px] shrink-0 items-center px-2 text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      <Copy aria-hidden="true" className="w-4 h-4 mr-1" />
                      {copyLabel('request')}
                    </button>
                  </div>
                  <pre className={CODE}>
                    <code>{currentEndpoint[lang]}</code>
                  </pre>
                </div>
              </div>

              {/* Response */}
              <div className="card p-0 overflow-hidden min-w-0 bg-neutral-800">
                <div className="text-white p-3 lg:p-4 min-w-0 h-full">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-success-400" />
                      <span className="text-neutral-300 text-sm">
                        {currentEndpoint.inbound ? 'Payload' : 'Response'}
                      </span>
                      <span className="px-2 py-1 bg-success-700 rounded text-xs font-medium">
                        {currentEndpoint.inbound ? 'signed' : 'code 200'}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`${copyLabel('response')} ${currentEndpoint.inbound ? 'payload' : 'response'}`}
                      onClick={() => copyCode(currentEndpoint.response, 'response')}
                      className="flex min-h-[44px] shrink-0 items-center px-2 text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      <Copy aria-hidden="true" className="w-4 h-4 mr-1" />
                      {copyLabel('response')}
                    </button>
                  </div>
                  <pre className={CODE}>
                    <code>{currentEndpoint.response}</code>
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-4 lg:mt-6 p-3 lg:p-4 bg-primary-50 rounded-lg flex flex-wrap items-baseline gap-x-2">
              <p className="text-primary-800">
                <strong>{currentEndpoint.title}:</strong> {currentEndpoint.description}
              </p>
              <a
                href={currentEndpoint.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 underline hover:text-primary-900 whitespace-nowrap text-sm"
              >
                Read the reference
                <NewTab />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Merchant hierarchy */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Full width, so its heading starts on the same edge as every other section's */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
            >
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-neutral-900 mb-6">
                Where a store number comes from
              </h2>
              <p className="text-lg text-neutral-600 mb-4">
                Orders and payouts are always created against a <strong>store</strong>, and
                attributed up the tree from there.
              </p>
              <p className="text-neutral-600 mb-6">
                Platforms get a sub-merchant per business they serve, all under one merchant
                account and one integration.
              </p>
              <a
                href={`${DOCS}/merchant/overview`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 font-medium hover:text-primary-600 inline-flex items-center"
              >
                Merchant &amp; store management
                <ExternalLink className="w-4 h-4 ml-2" />
                <NewTab />
              </a>
            </div>

            <div
              className="card p-4 lg:p-6 text-left w-full"
            >
              <div className="space-y-2">
                <div className="flex items-center p-3 bg-primary-50 rounded-lg">
                  <Database className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-neutral-900 text-sm">Merchant</div>
                    <div className="text-xs text-neutral-600">Your account, your credentials, your KYB</div>
                  </div>
                </div>
                <div className="ml-4 pl-4 border-l-2 border-neutral-200 space-y-2 pt-2">
                  <div className="flex items-center p-3 bg-neutral-50 rounded-lg">
                    <Globe className="w-5 h-5 text-neutral-500 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-neutral-900 text-sm">Sub-merchant</div>
                      <div className="text-xs text-neutral-500">One per business you serve</div>
                    </div>
                  </div>
                  <div className="ml-4 pl-4 border-l-2 border-neutral-200 pt-2">
                    <div className="flex items-center p-3 bg-neutral-50 rounded-lg">
                      <Store className="w-5 h-5 text-neutral-500 mr-3 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-neutral-900 text-sm">Store</div>
                        <div className="text-xs text-neutral-500">
                          The <code className="font-mono">storeNumber</code> every order needs
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Assets */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div
            className="section-head"
          >
            <h2 className="section-title">
              Supported cryptos & networks
            </h2>
            <p className="section-lead">
              Accept payments in multiple cryptocurrencies across different networks.
            </p>
          </div>

          {/* One compact panel: two coins to a row on a phone, three from md, each with its networks beside it */}
          <div className="grid max-w-4xl grid-cols-[repeat(2,minmax(0,1fr))] gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-[repeat(3,minmax(0,1fr))]">
            {supportedAssets.map((asset) => (
              <div key={`${asset.asset}-${asset.network}`} className="flex items-center gap-2.5 bg-white px-3 py-2.5 text-left lg:gap-3 lg:px-4 lg:py-3 max-md:[&:last-child:nth-child(odd)]:col-span-2">
                <img src={asset.logo} alt="" width={28} height={28} className="size-6 lg:size-7 shrink-0 rounded-full object-contain !mx-0" />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-neutral-900 leading-tight">
                    {asset.asset}
                    <span className="hidden sm:inline font-normal text-neutral-500"> · {asset.name}</span>
                  </div>
                  <div className="text-[11px] text-neutral-500 leading-snug">{asset.network.replace(/ \| /g, ' · ')}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[13px] text-neutral-500">More coming soon.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <div
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Ready to start building?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-neutral-300">
              Create a UAT account, generate a key, and make your first signed call.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://merchant.ezeebit.com/#/signup"
                target="_blank"
                rel="noopener noreferrer"
                className={HERO_PRIMARY}
              >
                Get started free
                <Key className="w-5 h-5 ml-2 inline" />
                <NewTab />
              </a>
              <a
                href={DOCS}
                target="_blank"
                rel="noopener noreferrer"
                className={HERO_SECONDARY}
              >
                Full documentation
                <ExternalLink className="w-5 h-5 ml-2 inline" />
                <NewTab />
              </a>
            </div>
          </div>
        </div>
      </section>
      </motion.div>
    </>
  )
}

export default Developers
