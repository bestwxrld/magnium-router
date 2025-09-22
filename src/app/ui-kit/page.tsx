'use client';
import { useState } from 'react';
import { Button, Input, Card, CardHeader, CardTitle, CardContent, CardFooter, Badge, Tabs, Alert } from '@/app/components/ui';

export default function UIKitPage() {
  const [tab, setTab] = useState('rec');
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-[color:var(--brand)]">UI Kit</h1>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Buttons</CardTitle></CardHeader>
          <CardContent className="flex gap-3 flex-wrap">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Inputs</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Поиск" />
            <Input placeholder="Email" type="email" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Badge</CardTitle></CardHeader>
          <CardContent className="flex gap-2 flex-wrap">
            <Badge>Default</Badge>
            <Badge className="bg-[color:var(--brand)]/10 text-[color:var(--brand)] border-[color:var(--brand)]/30">Brand</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Tabs</CardTitle></CardHeader>
          <CardContent>
            <Tabs
              tabs={[{ id: 'rec', label: 'Рекомендуем' }, { id: 'upd', label: 'Обновления' }]}
              defaultId={tab}
              onChange={setTab}
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader><CardTitle>Alerts</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Alert variant="info">Информационное сообщение</Alert>
            <Alert variant="success">Успех</Alert>
            <Alert variant="warning">Предупреждение</Alert>
            <Alert variant="error">Ошибка</Alert>
          </CardContent>
          <CardFooter className="text-sm opacity-70">Статусные цвета стандартные Tailwind; бренд — в кнопках/акцентах.</CardFooter>
        </Card>
      </section>
    </div>
  );
}
