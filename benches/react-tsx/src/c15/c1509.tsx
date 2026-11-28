import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4528 } from '../c45/c4528';
import { Component4529 } from '../c45/c4529';
import { Component4530 } from '../c45/c4530';

interface Item1509<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1509 { Compact, Expanded, Hidden }

export interface Component1509Props extends BaseProps {
  label?: string;
  initialMode?: Mode1509;
  children?: ReactNode;
}

function computeItems1509(seed: number, size: number): Item1509[] {
  const items: Item1509[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 751) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component1509({ id, depth, className, onSelect, label = 'Component 1509', initialMode = Mode1509.Compact }: Component1509Props) {
  const [mode, setMode] = useState<Mode1509>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1509(751, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1509.Compact ? Mode1509.Expanded : Mode1509.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1509.Hidden) return null;

  return (
    <section className={classNames('component-1509', className, mode === Mode1509.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1509.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4528 id={id + '-4528'} depth={depth + 1} onSelect={onSelect} />
        <Component4529 id={id + '-4529'} depth={depth + 1} onSelect={onSelect} />
        <Component4530 id={id + '-4530'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
