import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2065 } from '../c20/c2065';
import { Component2066 } from '../c20/c2066';
import { Component2067 } from '../c20/c2067';

interface Item688<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode688 { Compact, Expanded, Hidden }

export interface Component688Props extends BaseProps {
  label?: string;
  initialMode?: Mode688;
  children?: ReactNode;
}

function computeItems688(seed: number, size: number): Item688[] {
  const items: Item688[] = [];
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

export function Component688({ id, depth, className, onSelect, label = 'Component 688', initialMode = Mode688.Compact }: Component688Props) {
  const [mode, setMode] = useState<Mode688>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems688(450, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode688.Compact ? Mode688.Expanded : Mode688.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode688.Hidden) return null;

  return (
    <section className={classNames('component-688', className, mode === Mode688.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode688.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2065 id={id + '-2065'} depth={depth + 1} onSelect={onSelect} />
        <Component2066 id={id + '-2066'} depth={depth + 1} onSelect={onSelect} />
        <Component2067 id={id + '-2067'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
