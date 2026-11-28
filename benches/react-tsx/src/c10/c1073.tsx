import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3220 } from '../c32/c3220';
import { Component3221 } from '../c32/c3221';
import { Component3222 } from '../c32/c3222';

interface Item1073<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1073 { Compact, Expanded, Hidden }

export interface Component1073Props extends BaseProps {
  label?: string;
  initialMode?: Mode1073;
  children?: ReactNode;
}

function computeItems1073(seed: number, size: number): Item1073[] {
  const items: Item1073[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 149) % 997 });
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

export function Component1073({ id, depth, className, onSelect, label = 'Component 1073', initialMode = Mode1073.Compact }: Component1073Props) {
  const [mode, setMode] = useState<Mode1073>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1073(149, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1073.Compact ? Mode1073.Expanded : Mode1073.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1073.Hidden) return null;

  return (
    <section className={classNames('component-1073', className, mode === Mode1073.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1073.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3220 id={id + '-3220'} depth={depth + 1} onSelect={onSelect} />
        <Component3221 id={id + '-3221'} depth={depth + 1} onSelect={onSelect} />
        <Component3222 id={id + '-3222'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
