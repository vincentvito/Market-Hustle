import { notFound } from 'next/navigation'
import { TradePreview } from './TradePreview'
import './preview.css'

export default function TradePreviewPage() {
  if (process.env.NODE_ENV !== 'development') notFound()
  return <TradePreview />
}
