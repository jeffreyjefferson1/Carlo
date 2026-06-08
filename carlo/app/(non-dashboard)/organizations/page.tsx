"use client"
import OrganizationHeader from '@/components/organization/organization-header'
import OrganizationList from '@/components/organization/organization-list'
import React from 'react'

const OrganizationsPage = () => {

    return (
        <div className='w-full min-h-full flex flex-col items-stretch px-6 mx-auto space-y-4'>
            <OrganizationHeader />
            <OrganizationList />
        </div>
    )
}

export default OrganizationsPage