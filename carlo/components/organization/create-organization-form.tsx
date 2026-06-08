'use client'

import { useOrgs } from '@/hooks/use-organization';
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSet, FieldTitle } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CreateOrganizationForm = () => {
    const [name, setName] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false)
    const {createOrg} = useOrgs();
    const router = useRouter();

    const handleCreateOrg = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true)
        try {
            await createOrg(name)
            router.push('/organizations')
            setLoading(false)
        } catch (error) {
            throw new Error(`Failed to create Organization: ${error}`)
        }
        
    }

    return (
        <Card className='max-w-2xl w-full'>
            <CardHeader className="">
                <CardTitle className="text-xl">Create your Organization</CardTitle>
                <CardDescription>
                    Organizations let you group your projects. Each organization can be set up with distinct team members and billing options.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleCreateOrg}>
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="name">Name</FieldLabel>
                            <FieldDescription>
                                What is the name of your organization? You can change this later.
                            </FieldDescription>
                            <Input id="name" type="text" name="name" onChange={(e) => setName(e.target.value)} value={name} required />
                        </Field>
                        <FieldSet>
                            <FieldLabel htmlFor="compute-environment-p8w">
                                Plan
                            </FieldLabel>
                            <FieldDescription>
                                Select plan that fits your organization&apos;s needs best.
                            </FieldDescription>
                            <RadioGroup defaultValue="free">
                                <FieldLabel htmlFor="free-org" className='cursor-pointer disabled:cursor-not-allowed'>
                                    <Field orientation="horizontal">
                                        <FieldContent>
                                            <FieldTitle>Free - 0$/month</FieldTitle>
                                                <FieldDescription>
                                                    Free Plan Description.
                                                </FieldDescription>
                                            </FieldContent>
                                        <RadioGroupItem value="free" id="free-org"/>
                                    </Field>
                                </FieldLabel>
                                <FieldLabel htmlFor="pro-org" className='cursor-not-allowed opacity-75'>
                                    <Field orientation="horizontal">
                                        <FieldContent>
                                            <FieldTitle>Pro - 25$/month</FieldTitle>
                                            <FieldDescription>
                                                Coming Soon.
                                            </FieldDescription>
                                        </FieldContent>
                                        <RadioGroupItem value="pro" id="pro-org" disabled/>
                                    </Field>
                                </FieldLabel>
                            </RadioGroup>
                        </FieldSet>
                        <Field>
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Creating...' : 'Create Organization'}
                            </Button>
                            <Button 
                                variant={'outline'} 
                                type="button"
                                className=''
                                onClick={() => router.push('/organizations')}
                            >
                                Cancel
                            </Button>
                        </Field>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    )
}

export default CreateOrganizationForm
