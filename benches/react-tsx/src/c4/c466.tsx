import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1399 } from '../c13/c1399';
import { Component1400 } from '../c14/c1400';
import { Component1401 } from '../c14/c1401';

interface Item466<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode466 { Compact, Expanded, Hidden }

export interface Component466Props extends BaseProps {
  label?: string;
  initialMode?: Mode466;
  children?: ReactNode;
}

function computeItems466(seed: number, size: number): Item466[] {
  const items: Item466[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 383) % 997 });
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

export function Component466({ id, depth, className, onSelect, label = 'Component 466', initialMode = Mode466.Compact }: Component466Props) {
  const [mode, setMode] = useState<Mode466>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems466(383, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode466.Compact ? Mode466.Expanded : Mode466.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode466.Hidden) return null;

  return (
    <section className={classNames('component-466', className, mode === Mode466.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode466.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1399 id={id + '-1399'} depth={depth + 1} onSelect={onSelect} />
        <Component1400 id={id + '-1400'} depth={depth + 1} onSelect={onSelect} />
        <Component1401 id={id + '-1401'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
