import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3586 } from '../c35/c3586';
import { Component3587 } from '../c35/c3587';
import { Component3588 } from '../c35/c3588';

interface Item1195<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1195 { Compact, Expanded, Hidden }

export interface Component1195Props extends BaseProps {
  label?: string;
  initialMode?: Mode1195;
  children?: ReactNode;
}

function computeItems1195(seed: number, size: number): Item1195[] {
  const items: Item1195[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 283) % 997 });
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

export function Component1195({ id, depth, className, onSelect, label = 'Component 1195', initialMode = Mode1195.Compact }: Component1195Props) {
  const [mode, setMode] = useState<Mode1195>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1195(283, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1195.Compact ? Mode1195.Expanded : Mode1195.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1195.Hidden) return null;

  return (
    <section className={classNames('component-1195', className, mode === Mode1195.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1195.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3586 id={id + '-3586'} depth={depth + 1} onSelect={onSelect} />
        <Component3587 id={id + '-3587'} depth={depth + 1} onSelect={onSelect} />
        <Component3588 id={id + '-3588'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
