import { Label } from "@radix-ui/react-dropdown-menu"
import { useState } from "react"
import { useFormContext } from "react-hook-form"
import { Button } from "~/components/ui/button"
import { Checkbox } from "~/components/ui/checkbox"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form"
import { Input } from "~/components/ui/input"
import { type RegisterFormSchema } from "~/features/auth/pages/forms/register";

type RegisterFormInnerProps = {
        onRegisterSubmit: (values: RegisterFormSchema) => void;
    }

export const RegisterFormInner = (props: RegisterFormInnerProps) =>{
    const form = useFormContext<RegisterFormSchema>(); //refering to parent useForm

    const [showPassword, setShowPassword] = useState<boolean>(false);
    return (
        <form onSubmit={form.handleSubmit(props.onRegisterSubmit)} className="flex flex-col gap-y-1">
            <FormField
            control={form.control}
            name="email"
            render={({field}) => (
            <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                <Input type="email" {...field}/>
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
                    <Input type={ showPassword? 'text' : "password"} {...field} />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
            <Label className="flex items-center gap-2 text-muted-foreground">
                <Checkbox 
                    checked={showPassword} 
                    onCheckedChange={(checked) => setShowPassword(!!checked)} />
                    Show Password
            </Label>
            <Button className="mt-4">Buat Akun</Button>
        </form>
    )
}