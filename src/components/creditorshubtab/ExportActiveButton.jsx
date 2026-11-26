
'use client'


import { exportDebtorsToExcel } from '@/src/services/excelExport'
import Image from 'next/image'

export default function ExportActiveButton({ debtors }) {
  return (
    <button onClick={() => exportDebtorsToExcel(debtors)} className='bg-(--primaryColor) w-44 h-14 rounded text-white flex gap-2 items-center justify-center shadow-[4px_4px_4px_0px_rgba(0,0,0,0.75)]' >
        <Image
        src='/Icons/downloadIconW.svg'
        alt='downloadIcon'
        width={30}
        height={30}
        />              
        Active List
    </button>
  )
}