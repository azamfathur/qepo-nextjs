import { zodResolver } from '@hookform/resolvers/zod';
import Link from "next/link";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { PageContainer } from "~/components/layout/PageContainer";
import { SectionContainer } from "~/components/layout/SectionContainer";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "~/components/ui/card";
import { Form } from "~/components/ui/form";
import { type RegisterFormSchema, registerFormSchema } from "~/features/auth/pages/forms/register";
import { RegisterFormInner } from "../components/registerFormInner";

const RegisterPage = () => {

    const form = useForm<RegisterFormSchema>({
        resolver: zodResolver(registerFormSchema)
    });

    const handleRegisterSubmit = (values: RegisterFormSchema) =>{
        alert('registeer')
    }

    return (
        <PageContainer>
            <SectionContainer padded className="flex min-h-[calc(100vh-144px)] flex-col justify-center">
                <Card className="w-full max-w-[480px] self-center">
                    <CardHeader className="flex flex-col items-center justify-center">
                            <h1 className="text-primary text-2xl">Create an account</h1>
                            <p className="text-muted-foreground">Join the community</p>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <RegisterFormInner onRegisterSubmit={handleRegisterSubmit} />
                        </Form>
                       {/* sign up with google */}
                        <CardContent className="px-0 mt-4">
                            <CardFooter className="px-0 flex flex-col space-y-4">
                                <div className="flex items-center justify-between w-full gap-x-4">
                                    <div className="h-[0.5] w-full border-t-2" />
                                        <p className="flex-1 text-muted-foreground text-nowrap text-sm">Atau lanjut dengan</p>
                                    <div className="h-[0.5] w-full border-t-2" />
                                </div>
                                <Button variant="secondary" className="w-full hover:cursor-pointer" size="lg"><FcGoogle />Buat akun dengan Google</Button>
                                <p className="text-muted-foreground">Sudah punya akun ? <Link href="/login" className="text-primary font-bold">P, lomgin</Link></p>
                            </CardFooter>
                        </CardContent>
                    </CardContent>
                </Card>
            </SectionContainer>
        </PageContainer>
    )
}

export default RegisterPage;