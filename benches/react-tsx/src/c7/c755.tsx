import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2266 } from '../c22/c2266';
import { Component2267 } from '../c22/c2267';
import { Component2268 } from '../c22/c2268';

interface Item755<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode755 { Compact, Expanded, Hidden }

export interface Component755Props extends BaseProps {
  label?: string;
  initialMode?: Mode755;
  children?: ReactNode;
}

function computeItems755(seed: number, size: number): Item755[] {
  const items: Item755[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 958) % 997 });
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

export function Component755({ id, depth, className, onSelect, label = 'Component 755', initialMode = Mode755.Compact }: Component755Props) {
  const [mode, setMode] = useState<Mode755>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems755(958, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode755.Compact ? Mode755.Expanded : Mode755.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode755.Hidden) return null;

  return (
    <section className={classNames('component-755', className, mode === Mode755.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode755.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2266 id={id + '-2266'} depth={depth + 1} onSelect={onSelect} />
        <Component2267 id={id + '-2267'} depth={depth + 1} onSelect={onSelect} />
        <Component2268 id={id + '-2268'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
