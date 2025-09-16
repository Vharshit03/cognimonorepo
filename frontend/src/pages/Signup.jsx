import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {  useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { MagicCard } from "@/components/magicui/magic-card";
import { useDispatch,useSelector } from 'react-redux'
import { registerUser } from '../authSlice'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Moon, Sun } from 'lucide-react'
import { Link, useNavigate } from 'react-router'


const SchemaValidation = z.object({
  firstName: z.string().min(5, "Name must contain at least 5 characters"),
  emailId: z.string().email('Invalid Email'),
  password: z.string().min(8, "Password must be at least 8 characters")
})


const Signup = () => {

  const {isAuthenticated} = useSelector((state)=> state.auth)
  const dispatch = useDispatch()
  const Navigate = useNavigate()
 

  const form = useForm({
    resolver: zodResolver(SchemaValidation),
    defaultValues: {
      firstName: "",
      emailId: "",
      password: ""
    }
  })

   useEffect(()=>{
   if(isAuthenticated)
    Navigate('/')
  },[isAuthenticated])

  const onSubmit = (data) => {
    console.log(data)
    dispatch(registerUser(data))
  }

  return (
<div className='min-h-screen flex items-center justify-center bg-background text-foreground p-4 transition-colors duration-300'>
  <AnimatedThemeToggler className="fixed top-4 right-4"/>
  
    <MagicCard className="w-full max-w-sm rounded-2xl">
    <CardHeader className="text-center my-3">
      <CardTitle className="text-2xl">Create Account</CardTitle>
      <CardDescription>
        Enter your details to register
      </CardDescription>
      <CardAction>
        <Link to="/login"><Button variant="link">Login</Button></Link>
      </CardAction>
    </CardHeader>
    <CardContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter your name" 
                    {...field}
                    className="bg-background border-border/40"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="emailId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    placeholder="Enter your email" 
                    {...field}
                    className="bg-background border-border/40"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input 
                    type="password" 
                    placeholder="Enter your password" 
                    {...field}
                    className="bg-background border-border/40"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-2"
          >
            Create Account
          </Button>
        </form>
      </Form>
    </CardContent>
    <CardFooter>
      <Button variant="outline" className="w-full border-border/40 mb-4">
        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        Continue with Google
      </Button>
    </CardFooter>
  </MagicCard>
</div>
  )
}

export default Signup