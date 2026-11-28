import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4696 } from '../c46/c4696';
import { Component4697 } from '../c46/c4697';
import { Component4698 } from '../c46/c4698';

interface Item1565<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1565 { Compact, Expanded, Hidden }

export interface Component1565Props extends BaseProps {
  label?: string;
  initialMode?: Mode1565;
  children?: ReactNode;
}

function computeItems1565(seed: number, size: number): Item1565[] {
  const items: Item1565[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 850) % 997 });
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

export function Component1565({ id, depth, className, onSelect, label = 'Component 1565', initialMode = Mode1565.Compact }: Component1565Props) {
  const [mode, setMode] = useState<Mode1565>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1565(850, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1565.Compact ? Mode1565.Expanded : Mode1565.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1565.Hidden) return null;

  return (
    <section className={classNames('component-1565', className, mode === Mode1565.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1565.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4696 id={id + '-4696'} depth={depth + 1} onSelect={onSelect} />
        <Component4697 id={id + '-4697'} depth={depth + 1} onSelect={onSelect} />
        <Component4698 id={id + '-4698'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
