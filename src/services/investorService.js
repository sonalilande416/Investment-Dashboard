import { investors } from '../data/mockData'

const wait = () => new Promise((resolve) => window.setTimeout(resolve, 300 + Math.random() * 500))

export async function fetchInvestors() {
  await wait()
  return investors
}

export async function fetchInvestorProfile() {
  await wait()
  return {
    id: 'profile-001',
    name: 'Aditya',
    industries: ['Fintech', 'SaaS', 'Climate'],
    riskPreference: 'Medium',
    budget: 350000,
  }
}
