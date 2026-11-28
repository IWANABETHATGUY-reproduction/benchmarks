import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4207 } from '../c42/c4207';
import { Component4208 } from '../c42/c4208';
import { Component4209 } from '../c42/c4209';

interface Item1402<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1402 { Compact, Expanded, Hidden }

export interface Component1402Props extends BaseProps {
  label?: string;
  initialMode?: Mode1402;
  children?: ReactNode;
}

function computeItems1402(seed: number, size: number): Item1402[] {
  const items: Item1402[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 450) % 997 });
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

export function Component1402({ id, depth, className, onSelect, label = 'Component 1402', initialMode = Mode1402.Compact }: Component1402Props) {
  const [mode, setMode] = useState<Mode1402>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1402(450, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1402.Compact ? Mode1402.Expanded : Mode1402.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1402.Hidden) return null;

  return (
    <section className={classNames('component-1402', className, mode === Mode1402.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1402.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4207 id={id + '-4207'} depth={depth + 1} onSelect={onSelect} />
        <Component4208 id={id + '-4208'} depth={depth + 1} onSelect={onSelect} />
        <Component4209 id={id + '-4209'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
