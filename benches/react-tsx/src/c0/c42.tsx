import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component127 } from '../c1/c127';
import { Component128 } from '../c1/c128';
import { Component129 } from '../c1/c129';

interface Item42<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode42 { Compact, Expanded, Hidden }

export interface Component42Props extends BaseProps {
  label?: string;
  initialMode?: Mode42;
  children?: ReactNode;
}

function computeItems42(seed: number, size: number): Item42[] {
  const items: Item42[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 152) % 997 });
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

export function Component42({ id, depth, className, onSelect, label = 'Component 42', initialMode = Mode42.Compact }: Component42Props) {
  const [mode, setMode] = useState<Mode42>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems42(152, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode42.Compact ? Mode42.Expanded : Mode42.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode42.Hidden) return null;

  return (
    <section className={classNames('component-42', className, mode === Mode42.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode42.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component127 id={id + '-127'} depth={depth + 1} onSelect={onSelect} />
        <Component128 id={id + '-128'} depth={depth + 1} onSelect={onSelect} />
        <Component129 id={id + '-129'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
