import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1828 } from '../c18/c1828';
import { Component1829 } from '../c18/c1829';
import { Component1830 } from '../c18/c1830';

interface Item609<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode609 { Compact, Expanded, Hidden }

export interface Component609Props extends BaseProps {
  label?: string;
  initialMode?: Mode609;
  children?: ReactNode;
}

function computeItems609(seed: number, size: number): Item609[] {
  const items: Item609[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 622) % 997 });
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

export function Component609({ id, depth, className, onSelect, label = 'Component 609', initialMode = Mode609.Compact }: Component609Props) {
  const [mode, setMode] = useState<Mode609>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems609(622, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode609.Compact ? Mode609.Expanded : Mode609.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode609.Hidden) return null;

  return (
    <section className={classNames('component-609', className, mode === Mode609.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode609.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1828 id={id + '-1828'} depth={depth + 1} onSelect={onSelect} />
        <Component1829 id={id + '-1829'} depth={depth + 1} onSelect={onSelect} />
        <Component1830 id={id + '-1830'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
