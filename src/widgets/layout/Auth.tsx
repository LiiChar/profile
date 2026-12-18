'use client';

import { getCurrentUser } from "@/action/auth/login";
import { register } from "@/action/auth/register";
import { faker } from '@faker-js/faker';
import { useEffect } from "react";
import { toast } from "sonner";
import { getFromDict } from '@/helpers/i18n-client';
import { useDictionary } from '@/stores/lang/langProvider';
import { generateUUID } from "three/src/math/MathUtils.js";

export const Auth = () => {
  const { dict } = useDictionary();
  const t = (key: string, fallback: string) =>
    (getFromDict(dict, key) as string) || fallback;

  useEffect(() => {
    const verify = async () => {
       const user = await getCurrentUser();

				if (!user) {
					const name = faker.person.firstName();
					const uuid = generateUUID();
					await register({
						name: name,
						password: uuid,
					});
          return false;
				} else {
          return true;
        }
    }
    verify().then((data) => {
      if (!data) {
        toast(t('auth.register.success', 'Account created!'))
      } 
    })
  }, []);
	return (<></>)
}