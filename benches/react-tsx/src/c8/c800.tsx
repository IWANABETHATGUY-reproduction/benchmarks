import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2401 } from '../c24/c2401';
import { Component2402 } from '../c24/c2402';
import { Component2403 } from '../c24/c2403';

interface Item800<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode800 { Compact, Expanded, Hidden }

export interface Component800Props extends BaseProps {
  label?: string;
  initialMode?: Mode800;
  children?: ReactNode;
}

function computeItems800(seed: number, size: number): Item800[] {
  const items: Item800[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 181) % 997 });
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

export function Component800({ id, depth, className, onSelect, label = 'Component 800', initialMode = Mode800.Compact }: Component800Props) {
  const [mode, setMode] = useState<Mode800>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems800(181, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode800.Compact ? Mode800.Expanded : Mode800.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode800.Hidden) return null;

  return (
    <section className={classNames('component-800', className, mode === Mode800.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode800.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2401 id={id + '-2401'} depth={depth + 1} onSelect={onSelect} />
        <Component2402 id={id + '-2402'} depth={depth + 1} onSelect={onSelect} />
        <Component2403 id={id + '-2403'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
