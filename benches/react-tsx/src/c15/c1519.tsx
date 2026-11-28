import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4558 } from '../c45/c4558';
import { Component4559 } from '../c45/c4559';
import { Component4560 } from '../c45/c4560';

interface Item1519<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1519 { Compact, Expanded, Hidden }

export interface Component1519Props extends BaseProps {
  label?: string;
  initialMode?: Mode1519;
  children?: ReactNode;
}

function computeItems1519(seed: number, size: number): Item1519[] {
  const items: Item1519[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 165) % 997 });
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

export function Component1519({ id, depth, className, onSelect, label = 'Component 1519', initialMode = Mode1519.Compact }: Component1519Props) {
  const [mode, setMode] = useState<Mode1519>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1519(165, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1519.Compact ? Mode1519.Expanded : Mode1519.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1519.Hidden) return null;

  return (
    <section className={classNames('component-1519', className, mode === Mode1519.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1519.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4558 id={id + '-4558'} depth={depth + 1} onSelect={onSelect} />
        <Component4559 id={id + '-4559'} depth={depth + 1} onSelect={onSelect} />
        <Component4560 id={id + '-4560'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
