import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4762 } from '../c47/c4762';
import { Component4763 } from '../c47/c4763';
import { Component4764 } from '../c47/c4764';

interface Item1587<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1587 { Compact, Expanded, Hidden }

export interface Component1587Props extends BaseProps {
  label?: string;
  initialMode?: Mode1587;
  children?: ReactNode;
}

function computeItems1587(seed: number, size: number): Item1587[] {
  const items: Item1587[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 527) % 997 });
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

export function Component1587({ id, depth, className, onSelect, label = 'Component 1587', initialMode = Mode1587.Compact }: Component1587Props) {
  const [mode, setMode] = useState<Mode1587>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1587(527, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1587.Compact ? Mode1587.Expanded : Mode1587.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1587.Hidden) return null;

  return (
    <section className={classNames('component-1587', className, mode === Mode1587.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1587.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4762 id={id + '-4762'} depth={depth + 1} onSelect={onSelect} />
        <Component4763 id={id + '-4763'} depth={depth + 1} onSelect={onSelect} />
        <Component4764 id={id + '-4764'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
