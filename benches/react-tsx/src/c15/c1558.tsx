import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4675 } from '../c46/c4675';
import { Component4676 } from '../c46/c4676';
import { Component4677 } from '../c46/c4677';

interface Item1558<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1558 { Compact, Expanded, Hidden }

export interface Component1558Props extends BaseProps {
  label?: string;
  initialMode?: Mode1558;
  children?: ReactNode;
}

function computeItems1558(seed: number, size: number): Item1558[] {
  const items: Item1558[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 843) % 997 });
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

export function Component1558({ id, depth, className, onSelect, label = 'Component 1558', initialMode = Mode1558.Compact }: Component1558Props) {
  const [mode, setMode] = useState<Mode1558>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1558(843, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1558.Compact ? Mode1558.Expanded : Mode1558.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1558.Hidden) return null;

  return (
    <section className={classNames('component-1558', className, mode === Mode1558.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1558.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4675 id={id + '-4675'} depth={depth + 1} onSelect={onSelect} />
        <Component4676 id={id + '-4676'} depth={depth + 1} onSelect={onSelect} />
        <Component4677 id={id + '-4677'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
