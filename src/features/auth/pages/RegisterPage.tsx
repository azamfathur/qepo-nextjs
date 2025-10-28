import { Label } from "@radix-ui/react-dropdown-menu";
import { FormInput } from "lucide-react";
import { useForm } from "react-hook-form";
import z from "zod";
import { PageContainer } from "~/components/layout/PageContainer";
import { SectionContainer } from "~/components/layout/SectionContainer";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Checkbox } from "~/components/ui/checkbox";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import type { RegisterFormSchema } from "./forms/register";

const formSchema = z.object({
    username: z.string().min(2).max(50),
})

const RegisterPage = () => {
    const form = useForm<RegisterFormSchema>();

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
                            <form className="flex flex-col gap-y-1">
                                <FormField
                                control={form.control}
                                name="email"
                                render={({field}) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                    <Input />
                                    </FormControl>
                                    <FormDescription></FormDescription>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                        <Input type="password" />
                                        </FormControl>
                                        <FormDescription></FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <Label className="flex items-center gap-2 text-muted-foreground">
                                    <Checkbox />
                                     Show Password
                                </Label>
                                <Button className="mt-4">Buat Akun</Button>
                            </form>
                        </Form>

                        {/* CONTINUE WITH GOOGLE */}
                    </CardContent>
                </Card>
            </SectionContainer>
        </PageContainer>
    )
}

export default RegisterPage;