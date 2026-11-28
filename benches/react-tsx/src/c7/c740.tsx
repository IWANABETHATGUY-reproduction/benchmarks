import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2221 } from '../c22/c2221';
import { Component2222 } from '../c22/c2222';
import { Component2223 } from '../c22/c2223';

interface Item740<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode740 { Compact, Expanded, Hidden }

export interface Component740Props extends BaseProps {
  label?: string;
  initialMode?: Mode740;
  children?: ReactNode;
}

function computeItems740(seed: number, size: number): Item740[] {
  const items: Item740[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 658) % 997 });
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

export function Component740({ id, depth, className, onSelect, label = 'Component 740', initialMode = Mode740.Compact }: Component740Props) {
  const [mode, setMode] = useState<Mode740>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems740(658, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode740.Compact ? Mode740.Expanded : Mode740.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode740.Hidden) return null;

  return (
    <section className={classNames('component-740', className, mode === Mode740.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode740.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2221 id={id + '-2221'} depth={depth + 1} onSelect={onSelect} />
        <Component2222 id={id + '-2222'} depth={depth + 1} onSelect={onSelect} />
        <Component2223 id={id + '-2223'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
