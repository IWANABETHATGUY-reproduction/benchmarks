import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4795 } from '../c47/c4795';
import { Component4796 } from '../c47/c4796';
import { Component4797 } from '../c47/c4797';

interface Item1598<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1598 { Compact, Expanded, Hidden }

export interface Component1598Props extends BaseProps {
  label?: string;
  initialMode?: Mode1598;
  children?: ReactNode;
}

function computeItems1598(seed: number, size: number): Item1598[] {
  const items: Item1598[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 558) % 997 });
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

export function Component1598({ id, depth, className, onSelect, label = 'Component 1598', initialMode = Mode1598.Compact }: Component1598Props) {
  const [mode, setMode] = useState<Mode1598>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1598(558, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1598.Compact ? Mode1598.Expanded : Mode1598.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1598.Hidden) return null;

  return (
    <section className={classNames('component-1598', className, mode === Mode1598.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1598.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4795 id={id + '-4795'} depth={depth + 1} onSelect={onSelect} />
        <Component4796 id={id + '-4796'} depth={depth + 1} onSelect={onSelect} />
        <Component4797 id={id + '-4797'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
